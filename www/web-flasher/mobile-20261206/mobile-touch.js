/* Touch-only adaptation of the existing Blockly gesture; desktop gestures stay native. */
(() => {
  'use strict';
  const root = document.documentElement;
  if (!root.hasAttribute('data-tubit-mobile')) return;
  const installed = new WeakMap();
  function workspaces() {
    const focused = window.Blockly?.getMainWorkspace?.();
    // Hardware mode can replace the workspace before the new one gets focus.
    const registry = focused?.constructor?.superClass_?.constructor?.WorkspaceDB_;
    return Array.from(new Set([focused, ...Object.values(registry || {})]))
      .filter(workspace => workspace && !workspace.isFlyout && !workspace.options?.parentWorkspace);
  }
  function visible(workspace) {
    const svg = workspace.getParentSvg?.();
    if (!svg) return true;
    if (svg.isConnected === false) return false;
    const rect = svg.getBoundingClientRect?.();
    return !rect || (rect.width > 0 && rect.height > 0);
  }
  function mainWorkspace(target) {
    const all = workspaces();
    if (target instanceof Element) return all.find(workspace => visible(workspace) &&
      (workspace.getInjectionDiv?.() || workspace.getParentSvg?.())?.contains(target));
    return all.find(visible);
  }
  const isLandscape = () => matchMedia('(orientation: landscape)').matches;
  const editable = 'input, textarea, select, [contenteditable="true"]';
  let pinch = null;
  let ownsTouches = false;
  let zoomFrame = 0;

  function consume(event) {
    if (event.cancelable) event.preventDefault();
    event.stopImmediatePropagation();
  }

  function svgPoint(svg, x, y) {
    const matrix = svg.getScreenCTM();
    if (!matrix) return null;
    const point = svg.createSVGPoint();
    point.x = x;
    point.y = y;
    return point.matrixTransform(matrix.inverse());
  }

  function applyZoom() {
    zoomFrame = 0;
    if (!pinch?.active || pinch.workspace !== mainWorkspace() || !pinch.svg.isConnected) return;
    const {workspace, anchor, startScale, startDistance, distance} = pinch;
    const options = workspace.options.zoomOptions;
    const target = Math.max(options.minScale || 0.25,
      Math.min(options.maxScale || 4, startScale * distance / startDistance));
    const speed = options.scaleSpeed;
    if (!(speed > 1) || !(workspace.scale > 0) || Math.abs(target - workspace.scale) < 0.001) return;
    // Use Blockly's zoom instead of CSS scaling, so hit testing and snapping agree.
    workspace.zoom(anchor.x, anchor.y, Math.log(target / workspace.scale) / Math.log(speed));
  }

  function finishZoom() {
    if (zoomFrame) {
      cancelAnimationFrame(zoomFrame);
      applyZoom();
    }
    if (pinch) pinch.active = false;
  }

  document.addEventListener('touchstart', event => {
    // A fresh single touch also recovers from a lost end/cancel during mode changes.
    if (event.touches.length === 1) {
      if (ownsTouches) {
        finishZoom();
        pinch = null;
        ownsTouches = false;
      }
      if (!isLandscape() || !(event.target instanceof Element) ||
          !event.target.closest('svg.blocklySvg, svg.blocklyFlyout') || event.target.closest(editable)) return;
      const workspace = mainWorkspace(event.target);
      if (!workspace) return;
      installWorkspace(workspace);
      workspace.cancelCurrentGesture();
      // Disposing an unstarted native gesture clears Blockly's old touch ID too.
      // Do this before native touchstart handlers claim the new finger.
      workspace.getGesture(event)?.dispose();
      return;
    }
    if (ownsTouches) { consume(event); return; }
    if (!isLandscape() || event.touches.length !== 2) return;
    const workspace = mainWorkspace(event.target);
    if (!workspace || typeof workspace.zoom !== 'function') return;
    const svg = workspace.getParentSvg();
    const touches = Array.from(event.touches);
    // Both fingers must start in the same main canvas. Leave lists and UI alone.
    if (!svg || !touches.every(touch => touch.target instanceof Element &&
        touch.target.closest('svg.blocklySvg') === svg && !touch.target.closest(editable))) return;
    const [first, second] = touches;
    const distance = Math.hypot(second.clientX - first.clientX, second.clientY - first.clientY);
    const anchor = svgPoint(svg, (first.clientX + second.clientX) / 2,
      (first.clientY + second.clientY) / 2);
    if (!anchor || distance < 8) return;
    workspace.cancelCurrentGesture();
    pinch = {workspace, svg, anchor, startScale: workspace.scale,
      startDistance: distance, distance, ids: touches.map(touch => touch.identifier), active: true};
    ownsTouches = true;
    consume(event);
  }, {capture: true, passive: false});

  document.addEventListener('touchmove', event => {
    if (!ownsTouches) return;
    consume(event);
    if (!pinch?.active) return;
    if (!isLandscape() || pinch.workspace !== mainWorkspace() || !pinch.svg.isConnected) {
      finishZoom();
      return;
    }
    const touches = Array.from(event.touches);
    const [first, second] = pinch.ids.map(id => touches.find(touch => touch.identifier === id));
    if (!first || !second) { finishZoom(); return; }
    pinch.distance = Math.hypot(second.clientX - first.clientX, second.clientY - first.clientY);
    if (!zoomFrame) zoomFrame = requestAnimationFrame(applyZoom);
  }, {capture: true, passive: false});

  function endTouches(event) {
    if (!ownsTouches) return;
    consume(event);
    if (event.type === 'touchcancel' || !pinch.ids.every(id =>
        Array.from(event.touches).some(touch => touch.identifier === id))) finishZoom();
    // After lifting one finger, wait for all fingers to lift before single drag.
    if (event.touches.length === 0) {
      finishZoom();
      pinch = null;
      ownsTouches = false;
    }
  }
  document.addEventListener('touchend', endTouches, {capture: true, passive: false});
  document.addEventListener('touchcancel', endTouches, {capture: true, passive: false});
  window.addEventListener('resize', finishZoom);
  window.addEventListener('pagehide', () => {
    finishZoom();
    pinch = null;
    ownsTouches = false;
  });
  root.setAttribute('data-tubit-mobile-pinch-ready', 'true');

  function prepareTouchGesture(gesture) {
    if (!gesture || gesture.tubitTouchPrepared_) return;
    gesture.tubitTouchPrepared_ = true;
    const update = gesture.updateDragDelta_;
    if (typeof update !== 'function') return;
    // The bundled Blockly registers root touch listeners without passive:false.
    // Give real touch gestures explicit, disposable native move/end listeners.
    gesture.bindMouseEvents = function(start) {
      const id = start.changedTouches[0].identifier;
      const normalized = event => {
        const touch = Array.from(event.changedTouches).find(touch => touch.identifier === id);
        return touch && {
          type: event.type, target: event.target, changedTouches: [touch],
          clientX: touch.clientX, clientY: touch.clientY,
          preventDefault: () => { if (event.cancelable) event.preventDefault(); },
          stopPropagation: () => event.stopPropagation()
        };
      };
      const move = event => {
        const touchEvent = normalized(event);
        if (touchEvent) this.handleMove(touchEvent);
      };
      const up = event => {
        const touchEvent = normalized(event);
        if (!touchEvent) return;
        if (event.type === 'touchcancel') this.cancel();
        else this.handleUp(touchEvent);
      };
      this.onMoveWrapper_ = [[document, 'touchmove', move]];
      this.onUpWrapper_ = [[document, 'touchend', up], [document, 'touchcancel', up]];
      for (const [node, type, listener] of [...this.onMoveWrapper_, ...this.onUpWrapper_]) {
        node.addEventListener(type, listener, {passive: false});
      }
      start.preventDefault();
      start.stopPropagation();
    };
    gesture.updateDragDelta_ = function(point) {
      if (!this.hasExceededDragRadius_ && this.flyout_ && this.targetBlock_ &&
          !this.targetBlock_.disabled && this.flyout_.isScrollable()) {
        const x = point.x - this.mouseDownXY_.x;
        const y = point.y - this.mouseDownXY_.y;
        const towardWorkspace = this.flyout_.isDragTowardWorkspace({x, y});
        // Wait through the first finger jitter before committing to list scrolling.
        // Keep the native direction rule, creation, snapping, undo and drag offsets.
        const ready = towardWorkspace ? Math.abs(x) >= 10 : Math.abs(y) >= 18;
        if (!ready) {
          this.currentDragDeltaXY_.x = x;
          this.currentDragDeltaXY_.y = y;
          return false;
        }
      }
      return update.call(this, point);
    };
  }

  function installWorkspace(workspace) {
    if (!workspace || typeof workspace.getGesture !== 'function') return;
    let route = installed.get(workspace);
    if (!route) {
      const getGesture = workspace.getGesture;
      workspace.getGesture = function(event) {
        const gesture = getGesture.call(this, event);
        if (event.type === 'touchstart') prepareTouchGesture(gesture);
        return gesture;
      };
      route = workspace.getGesture.bind(workspace);
      installed.set(workspace, route);
    }
    // Flyout.init caches a bound getGesture; refresh it when changing modes.
    const flyoutWorkspace = workspace.getFlyout?.()?.getWorkspace?.();
    if (flyoutWorkspace && flyoutWorkspace.getGesture !== route) flyoutWorkspace.getGesture = route;
    root.setAttribute('data-tubit-mobile-touch-ready', 'true');
    root.setAttribute('data-tubit-mobile-touch-routing', 'explicit-native');
  }
  function install() {
    workspaces().forEach(installWorkspace);
  }

  // A non-passive listener on the workspace keeps browser scrolling from taking
  // over a Blockly gesture. Do not cancel touches on editable fields or menus.
  const app = document.getElementById('app');
  app?.addEventListener('touchmove', event => {
    if (!isLandscape()) return;
    const target = event.target;
    if (!(target instanceof Element) || !target.closest('svg.blocklySvg, svg.blocklyFlyout') ||
        target.closest(editable)) return;
    if (event.cancelable) event.preventDefault();
  }, {passive: false});

  // Blockly replaces the main workspace when changing device or editor modes.
  install();
  setInterval(install, 500);
})();
