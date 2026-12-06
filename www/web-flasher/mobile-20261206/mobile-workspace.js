(() => {
  'use strict';
  const root = document.documentElement;
  const forced = new URLSearchParams(location.search).get('mobilePreview') === '1';
  const ua = navigator.userAgent || '';
  const mobile = forced || navigator.userAgentData?.mobile ||
    /Android|iPhone|iPad|iPod|Tablet|Windows Phone|Silk/i.test(ua) ||
    (/Macintosh|MacIntel/i.test(`${ua} ${navigator.platform}`) && navigator.maxTouchPoints > 1);
  if (!mobile) return;
  root.setAttribute('data-tubit-mobile', '');
  root.setAttribute('data-tubit-mobile-workspace', '');
  const app = document.getElementById('app');
  if (!app) return;

  const selectors = {
    header: '[class*="hardware-header_hardware-header-wrapper_"]',
    hardware: '[class*="hardware_hardware-wrapper_"]',
    code: '[class*="hardware_code-editor-wrapper_"]',
    console: '[class*="hardware_hardware-console-wrapper_"]',
    menu: '[class*="gui_menu-bar-position_"]',
    tail: '[class*="menu-bar_tail-menu_"]',
    hide: '[class*="hardware-header_stage-hide-group_"] [role="button"]',
    show: '[class*="hardware-header_stage-size-toggle-group_"] [role="button"]'
  };
  const state = {code: false, console: false};
  let controls, moreButton, codeHost, workspaceHost, frame = 0, resizing = false;
  const codeSizeObserver = new ResizeObserver(() => resizeEditors());
  const workspaceSizeObserver = new ResizeObserver(() => resizeEditors());
  const centeredPaintEditors = new WeakMap();

  function setSizeProperty(element, property, value) {
    if (element.style.getPropertyValue(property) !== value) element.style.setProperty(property, value);
  }

  function layoutScratch() {
    const hardware = app.querySelector(selectors.hardware);
    const stagePane = app.querySelector('[class*="gui_stage-and-target-wrapper_"][class*="gui_show-stage_"]');
    const scratch = !!stagePane && !hardware;
    root.toggleAttribute('data-tubit-scratch-mode', scratch);
    if (!scratch || !matchMedia('(orientation: landscape)').matches) return;
    const flex = app.querySelector('[class*="gui_flex-wrapper_"]');
    const stageCanvas = stagePane.querySelector('[class*="stage_stage_"]');
    if (!flex || !stageCanvas || !flex.clientHeight || !flex.clientWidth) return;

    // Preserve the stage's native 4:3 canvas and all of its event coordinates.
    // CSS zoom scales the complete pane, rather than clipping a fixed-size canvas.
    const canvasWidth = parseFloat(stageCanvas.style.width) || 480;
    const canvasHeight = parseFloat(stageCanvas.style.height) || 360;
    const logicalWidth = canvasWidth + 18;
    if (stagePane.querySelector('[class*="stage-wrapper_full-screen_"]')) {
      // Native full-screen already fits its canvas to the viewport.
      setSizeProperty(root, '--tubit-scratch-stage-scale', '1');
      setSizeProperty(root, '--tubit-scratch-stage-width', `${logicalWidth}px`);
      setSizeProperty(root, '--tubit-scratch-stage-height', `${flex.clientHeight}px`);
      return;
    }
    const wantedWidth = Math.min(360, flex.clientWidth * (canvasWidth <= 260 ? .24 : .31));
    const stageScale = Math.max(.25, Math.min(1, wantedWidth / logicalWidth,
      Math.max(1, flex.clientHeight - 44) / (canvasHeight + 196)));
    setSizeProperty(root, '--tubit-scratch-stage-scale', stageScale.toFixed(5));
    setSizeProperty(root, '--tubit-scratch-stage-width', `${logicalWidth}px`);
    setSizeProperty(root, '--tubit-scratch-stage-height', `${Math.floor(flex.clientHeight / stageScale)}px`);

    for (const asset of app.querySelectorAll('[class*="asset-panel_wrapper_"]')) {
      const panel = asset.closest('[role="tabpanel"]');
      if (!panel || !panel.clientWidth || !panel.clientHeight) continue;
      // Give the desktop tools a complete logical editor, then scale it as one unit.
      const scale = Math.min(1, panel.clientWidth / 760, panel.clientHeight / 460);
      if (scale <= 0) continue;
      asset.setAttribute('data-tubit-scaled-asset', '');
      asset.setAttribute('data-tubit-asset-kind', asset.querySelector('[class*="paint-editor_editor-container_"]') ? 'costume' : 'sound');
      setSizeProperty(asset, '--tubit-asset-scale', scale.toFixed(5));
      setSizeProperty(asset, '--tubit-asset-width', `${Math.floor(panel.clientWidth / scale)}px`);
      setSizeProperty(asset, '--tubit-asset-height', `${Math.floor(panel.clientHeight / scale)}px`);
      const paint = asset.querySelector('[class*="paint-editor_editor-container_"]');
      const reset = paint?.querySelector('img[alt="Zoom Reset"]')?.closest('[role="button"]');
      const paintSize = `${panel.clientWidth}x${panel.clientHeight}`;
      if (paint && reset && centeredPaintEditors.get(paint) !== paintSize) {
        centeredPaintEditors.set(paint, paintSize);
        // The native paint view keeps its old center when its available size changes.
        // Recenter only on opening/resizing, without changing any costume pixels.
        requestAnimationFrame(() => requestAnimationFrame(() => {
          if (reset.isConnected && reset.getBoundingClientRect().width) {
            reset.click();
            // Native reset uses a close desktop view; give short phone canvases more room.
            if (scale < .8) paint.querySelector('img[alt="Zoom Out"]')?.closest('[role="button"]')?.click();
          }
        }));
      }
    }
  }

  function layoutCodeEditor() {
    const host = app.querySelector('.react-monaco-editor-container');
    const editor = host?.querySelector('.monaco-editor')?.tubitBlockCodeEditor;
    if (host?.clientWidth && host.clientHeight && editor && typeof editor.layout === 'function') {
      editor.layout({width: host.clientWidth, height: host.clientHeight});
    }
  }

  // Keep both original editors mounted: compile and upload read their model/logs.
  function render() {
    root.toggleAttribute('data-tubit-code-open', state.code);
    root.toggleAttribute('data-tubit-console-open', state.console);
    root.toggleAttribute('data-tubit-panels-folded', !state.code && !state.console);
    for (const key of ['code', 'console']) {
      const panel = app.querySelector(selectors[key]);
      if (panel) {
        panel.id = `tubit-mobile-${key}-panel`;
        panel.setAttribute('aria-hidden', String(!state[key]));
        panel.toggleAttribute('inert', !state[key]);
      }
      const button = controls?.querySelector(`[data-panel="${key}"]`);
      if (button) {
        button.setAttribute('aria-expanded', String(state[key]));
        button.setAttribute('aria-pressed', String(state[key]));
        button.title = `${state[key] ? '收折' : '展開'}${key === 'code' ? '程式碼' : '監控'}`;
      }
    }
  }

  function resizeEditors() {
    if (resizing) return;
    resizing = true;
    requestAnimationFrame(() => {
      layoutScratch();
      // The existing Blockly and Monaco containers already listen for resize.
      window.dispatchEvent(new Event('resize'));
      requestAnimationFrame(() => { layoutScratch(); layoutCodeEditor(); });
      resizing = false;
    });
  }

  function togglePanel(key) {
    state[key] = !state[key];
    render();
    resizeEditors();
  }

  function closeMore() {
    root.removeAttribute('data-tubit-more-open');
    moreButton?.setAttribute('aria-expanded', 'false');
  }

  function mount() {
    layoutScratch();
    const nextWorkspaceHost = app.querySelector('[class*="gui_editor-wrapper_"]');
    if (nextWorkspaceHost && workspaceHost !== nextWorkspaceHost) {
      workspaceSizeObserver.disconnect();
      workspaceHost = nextWorkspaceHost;
      workspaceSizeObserver.observe(workspaceHost);
    }
    const header = app.querySelector(selectors.header);
    const hardware = app.querySelector(selectors.hardware);
    if (header && hardware && (!controls?.isConnected || controls.parentElement !== header)) {
      controls = document.createElement('div');
      controls.className = 'tubit-mobile-panel-controls';
      controls.setAttribute('role', 'group');
      controls.setAttribute('aria-label', '顯示或收折右側面板');
      for (const [key, label] of [['code', '程式碼'], ['console', '監控']]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.panel = key;
        button.className = 'tubit-mobile-panel-button';
        button.textContent = label;
        button.setAttribute('aria-controls', `tubit-mobile-${key}-panel`);
        button.addEventListener('click', () => togglePanel(key));
        controls.append(button);
      }
      header.append(controls);
      render();
      resizeEditors();
    }
    const menu = app.querySelector(selectors.menu);
    if (menu && (!moreButton?.isConnected || moreButton.parentElement !== menu)) {
      moreButton = document.createElement('button');
      moreButton.type = 'button';
      moreButton.className = 'tubit-mobile-more';
      moreButton.textContent = '更多';
      moreButton.setAttribute('aria-label', '更多功能');
      moreButton.setAttribute('aria-expanded', 'false');
      moreButton.setAttribute('aria-controls', 'tubit-mobile-more-menu');
      moreButton.addEventListener('click', () => {
        const open = !root.hasAttribute('data-tubit-more-open');
        root.toggleAttribute('data-tubit-more-open', open);
        moreButton.setAttribute('aria-expanded', String(open));
      });
      menu.append(moreButton);
    }
    const tail = app.querySelector(selectors.tail);
    if (tail && tail.id !== 'tubit-mobile-more-menu') tail.id = 'tubit-mobile-more-menu';
    const settings = tail?.querySelector('[class*="menu-bar_menu-bar-item_"]:has([class*="menu-bar_setting-icon_"])');
    if (settings) {
      let toggle = settings.querySelector('.tubit-mobile-settings-toggle');
      if (!toggle) {
        toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'tubit-mobile-settings-toggle';
        toggle.setAttribute('aria-label', '設定');
        toggle.addEventListener('click', event => {
          event.stopPropagation();
          settings.click();
        });
        settings.append(toggle);
      }
      const expanded = !!settings.querySelector('ul');
      const label = expanded ? '設定（點此返回）' : '設定';
      if (toggle.textContent !== label) toggle.textContent = label;
      toggle.setAttribute('aria-expanded', String(expanded));
    }
    const nextCodeHost = app.querySelector('.react-monaco-editor-container');
    if (nextCodeHost && codeHost !== nextCodeHost) {
      codeSizeObserver.disconnect();
      codeHost = nextCodeHost;
      codeSizeObserver.observe(codeHost);
      resizeEditors();
    }
    const consolePanel = app.querySelector(selectors.console);
    if (consolePanel && !consolePanel.querySelector('.tubit-mobile-monitor-caption')) {
      const caption = document.createElement('div');
      caption.className = 'tubit-mobile-monitor-caption';
      caption.textContent = '監控／輸出';
      caption.title = '保留原有監控與輸出；此預覽未新增 OTA 即時資料通道。';
      consolePanel.prepend(caption);
    }
  }

  // Intercept the old desktop panel shortcuts before they unmount an editor.
  app.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest(selectors.hide)) {
      event.stopPropagation();
      state.code = state.console = false;
      render();
      resizeEditors();
    } else if (event.target.closest(selectors.show)) {
      event.stopPropagation();
      state.code = true;
      render();
      resizeEditors();
    }
    if (!event.target.closest(`${selectors.tail}, .tubit-mobile-more`)) closeMore();
  }, true);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && root.hasAttribute('data-tubit-more-open')) {
      closeMore();
      moreButton?.focus();
    }
  });
  document.addEventListener('click', event => {
    if (event.target instanceof Element && !event.target.closest(`${selectors.tail}, .tubit-mobile-more`)) closeMore();
  });

  const portrait = matchMedia('(orientation: portrait)');
  function orientationChanged() {
    const prompt = document.getElementById('tubit-orientation-gate');
    root.toggleAttribute('data-tubit-landscape-required', portrait.matches);
    app.toggleAttribute('inert', portrait.matches);
    if (prompt) prompt.hidden = !portrait.matches;
    closeMore();
    resizeEditors();
  }
  portrait.addEventListener('change', orientationChanged);
  window.addEventListener('pageshow', orientationChanged);
  window.addEventListener('resize', () => requestAnimationFrame(() => { layoutScratch(); layoutCodeEditor(); }));
  window.visualViewport?.addEventListener('resize', resizeEditors);
  new MutationObserver(records => {
    // SVG blocks change on every drag frame; they cannot add toolbar controls.
    if (records.every(record => record.target instanceof Element && record.target.closest('.injectionDiv'))) return;
    if (frame) return;
    frame = requestAnimationFrame(() => { frame = 0; mount(); });
  }).observe(app, {childList: true, subtree: true});
  render();
  mount();
  orientationChanged();
})();
