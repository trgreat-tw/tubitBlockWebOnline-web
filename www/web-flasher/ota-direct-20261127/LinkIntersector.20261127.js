/**
 * LinkIntersector.js
 * 
 * 攔截 GUI 與 tubitblock-link 之間的 WebSocket 通訊。
 * 當偵測到 upload 請求時，改由瀏覽器端發起：
 * 1. 向 Link Server 請求 /compile (模擬線上編譯)
 * 2. 獲取 Binary 後，使用 Web Serial (Esp32WebFlasher) 進行燒錄。
 */

(function () {
    const OriginalWebSocket = window.WebSocket;

    // --- 編譯伺服器設定 ---
    const ONLINE_COMPILE_URL = window.TUBITBLOCK_COMPILE_SERVER
        || '/compile';
    const LOCAL_COMPILE_URL = window.TUBITBLOCK_LOCAL_COMPILE_SERVER || null;

    function normalizeCompileMode(mode) {
        return (mode === 'local' && LOCAL_COMPILE_URL) ? 'local' : 'online';
    }

    function getCompileServerUrl() {
        return compileMode === 'local' ? LOCAL_COMPILE_URL : ONLINE_COMPILE_URL;
    }

    function getCompileHealthUrl() {
        if (compileMode === 'local' && LOCAL_COMPILE_URL) {
            return LOCAL_COMPILE_URL.replace(/\/compile\/?$/, '/');
        }
        return ONLINE_COMPILE_URL.replace(/\/compile\/?$/, '/');
    }

    // Read the last selected mode from localStorage. Public HTTPS stays online
    // unless a local compiler URL is explicitly provided by the page.
    let compileMode = normalizeCompileMode(localStorage.getItem('tubitblock_compile_mode'));
    let COMPILE_SERVER_URL = getCompileServerUrl();

    const NANO_BOOTLOADER_STORAGE_KEY = 'tubitblock_nano_bootloader';
    const NANO_PROFILES = Object.freeze({
        new: Object.freeze({
            fqbn: 'arduino:avr:nano:cpu=atmega328',
            baudRate: 115200,
            label: 'Nano ATmega328P（新版 Bootloader，115200）'
        }),
        old: Object.freeze({
            fqbn: 'arduino:avr:nano:cpu=atmega328old',
            baudRate: 57600,
            label: 'Nano ATmega328P（舊版 Bootloader，57600）'
        })
    });

    function getSelectedNanoProfileKey() {
        const saved = localStorage.getItem(NANO_BOOTLOADER_STORAGE_KEY);
        return Object.prototype.hasOwnProperty.call(NANO_PROFILES, saved) ? saved : 'old';
    }

    function getSelectedNanoProfile() {
        return NANO_PROFILES[getSelectedNanoProfileKey()];
    }

    function isNanoFqbn(fqbn) {
        return /^arduino:avr:nano(?::|$)/i.test(String(fqbn || '').trim());
    }

    function resolveEffectiveBoardFqbn(fqbn) {
        const normalized = String(fqbn || '').trim();
        return isNanoFqbn(normalized) ? getSelectedNanoProfile().fqbn : normalized || null;
    }

    function getAvrUploadBaud(fqbn) {
        return resolveEffectiveBoardFqbn(fqbn) === NANO_PROFILES.old.fqbn
            ? NANO_PROFILES.old.baudRate
            : 115200;
    }

    function getBoardUploadBaud(fqbn) {
        return /esp32/i.test(String(fqbn || '')) ? 460800 : getAvrUploadBaud(fqbn);
    }

    // --- 編譯快取 (Phase 4) ---
    let cachedArtifacts = null;       // Base64 artifacts from last successful compile
    let cachedFlashAddresses = null;  // 對應的 flash 地址映射（由 server 回傳）
    let cachedCodeHash = null;        // 用來判斷程式碼是否已變更
    let cachedBoardFqbn = null;       // 防止切換控制板後誤用上一塊板子的產物
    let cachedLibraryKey = null;      // 防止不同 extension/library context 誤用上一份產物
    let lastKnownBoardFqbn = null;    // 最近一次 GUI upload 請求中的控制板
    let isCompiling = false;          // 防止重複點擊
    let isUploading = false;          // 燒錄進行中（防止燒錄期間觸發編譯）
    window.tubitWebFlasherBusy = () => isCompiling || isUploading;
    let isSerialReading = false;      // GUI 是否已啟動串口讀取（read 方法觸發）
    let activeFakeWs = null;          // 當前活動的 fake WebSocket 引用（用於 onDataReceived）

    function clearCompileCache() {
        cachedArtifacts = null;
        cachedFlashAddresses = null;
        cachedCodeHash = null;
        cachedBoardFqbn = null;
        cachedLibraryKey = null;
    }

    function collectLibraryReferences(value, output) {
        if (!value) return;
        if (typeof value === 'string') {
            const normalized = value.trim();
            if (normalized) output.push(normalized);
            return;
        }
        if (Array.isArray(value)) {
            value.forEach(item => collectLibraryReferences(item, output));
            return;
        }
        if (typeof value === 'object') {
            Object.values(value).forEach(item => collectLibraryReferences(item, output));
        }
    }

    function getRequestLibraryKey(params) {
        const references = [];
        collectLibraryReferences(params && params.config && params.config.library, references);
        collectLibraryReferences(params && params.extensionLibraries, references);
        return [...new Set(references)].sort().join('|');
    }

    function getCurrentBoardLabel() {
        const deviceIcon = document.querySelector('[class*="menu-bar_device-icon_"]');
        const deviceItem = deviceIcon && (deviceIcon.closest('[class*="menu-bar_hoverable_"]') || deviceIcon.parentElement);
        return (deviceItem && deviceItem.textContent || '').replace(/\s+/g, ' ').trim();
    }

    function syncNanoBootloaderSelector() {
        const selector = document.getElementById('web-flasher-nano-bootloader');
        if (!selector) return;
        const isNanoSelected = /nano/i.test(getCurrentBoardLabel());
        const profile = getSelectedNanoProfile();
        selector.value = getSelectedNanoProfileKey();
        selector.style.display = isNanoSelected ? 'inline-block' : 'none';
        selector.disabled = isCompiling || isUploading;
        selector.title = `目前使用 ${profile.fqbn}，燒錄速度 ${profile.baudRate} baud`;
    }
    
    // --- 階段 1：DOM 監聽與「編譯」按鈕 + 模式切換注入 ---
    function getCompileModeLabel() {
        return compileMode === 'local' ? '💻 本地' : '🌐 線上';
    }

    function injectCompileButton() {
        const uploadButton = document.querySelector('div.hardware-header_upload-button_24CyN');
        if (uploadButton && !document.getElementById('web-flasher-compile-btn')) {
            console.log('[Intersector] Found Upload button, injecting Compile + Toggle buttons...');
            
            // === 模式切換按鈕 ===
            const toggleBtn = document.createElement('div');
            toggleBtn.id = 'web-flasher-mode-toggle';
            toggleBtn.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;' +
                'padding:0 15px;margin-right:1px;border-radius:4px 0 0 4px;cursor:pointer;' +
                'font-size:12px;font-weight:bold;color:#fff;user-select:none;' +
                'transition:all 0.2s;min-width:70px;height:32px;box-sizing:border-box;';
            toggleBtn.title = LOCAL_COMPILE_URL ? '切換本地/線上編譯模式' : '公開版固定使用線上編譯';

            // === 編譯按鈕 ===
            const compileButton = uploadButton.cloneNode(true);
            compileButton.id = 'web-flasher-compile-btn';
            compileButton.style.marginRight = '6px';
            compileButton.style.borderTopLeftRadius = '0';
            compileButton.style.borderBottomLeftRadius = '0';
            compileButton.style.transition = 'all 0.2s';
            compileButton.style.minWidth = '70px';
            compileButton.style.padding = '0 15px';
            compileButton.style.boxSizing = 'border-box';
            compileButton.style.display = 'inline-flex';
            compileButton.style.justifyContent = 'center';
            compileButton.style.alignItems = 'center';

            // 移除複製出的上傳圖示（使用者希望編譯按鈕不要和上傳一樣的圖案，若無合適的寧願不要）
            const icon = compileButton.querySelector('img') || compileButton.querySelector('svg');
            if (icon) {
                icon.remove();
            }

            // === Arduino Nano 新／舊 Bootloader 選擇 ===
            const nanoSelector = document.createElement('select');
            nanoSelector.id = 'web-flasher-nano-bootloader';
            nanoSelector.setAttribute('aria-label', 'Arduino Nano Bootloader 版本');
            nanoSelector.style.cssText = 'display:none;height:32px;max-width:245px;margin-right:6px;' +
                'padding:0 8px;border:1px solid #b8c5d6;border-radius:4px;background:#fff;' +
                'color:#25364d;font-size:12px;box-sizing:border-box;';
            Object.entries(NANO_PROFILES).forEach(([key, profile]) => {
                const option = document.createElement('option');
                option.value = key;
                option.textContent = profile.label;
                nanoSelector.appendChild(option);
            });
            nanoSelector.value = getSelectedNanoProfileKey();
            nanoSelector.addEventListener('change', () => {
                if (isCompiling || isUploading) {
                    nanoSelector.value = getSelectedNanoProfileKey();
                    alert('編譯或燒錄進行中，請稍後再切換 Nano 版本。');
                    return;
                }
                if (!Object.prototype.hasOwnProperty.call(NANO_PROFILES, nanoSelector.value)) {
                    nanoSelector.value = 'old';
                }
                localStorage.setItem(NANO_BOOTLOADER_STORAGE_KEY, nanoSelector.value);
                clearCompileCache();
                if (/nano/i.test(getCurrentBoardLabel())) {
                    lastKnownBoardFqbn = getSelectedNanoProfile().fqbn;
                }
                syncNanoBootloaderSelector();
            });
            
            // 統一更新兩個按鈕的主題/狀態
            function updateTheme() {
                const isLocal = compileMode === 'local';
                // 線上為深藍色，本地為深橘色(對比凸顯)
                const themeColor = isLocal ? '#e65100' : '#1565c0';
                
                toggleBtn.textContent = getCompileModeLabel();
                toggleBtn.style.backgroundColor = themeColor;
                
                compileButton.style.backgroundColor = themeColor;
                compileButton.style.borderColor = themeColor; // 確保若原本帶有邊框顏色也會同步
                const textSpan = compileButton.querySelector('span');
                if (textSpan) {
                    textSpan.textContent = '編譯';
                }
            }

            compileButton.addEventListener('click', (e) => {
                e.stopPropagation();
                handleCompileOnly(compileButton);
            });

            toggleBtn.addEventListener('click', async (e) => {
                e.stopPropagation();
                if (isCompiling || isUploading) {
                    alert('編譯或燒錄進行中，請稍後再切換。');
                    return;
                }

                if (compileMode === 'online') {
                    if (!LOCAL_COMPILE_URL) {
                        alert('公開版固定使用線上編譯伺服器。');
                        return;
                    }

                    // Switch to local only after the configured local compiler responds.
                    toggleBtn.textContent = '⏳ 偵測中...';
                    toggleBtn.style.backgroundColor = '#757575';
                    compileButton.style.backgroundColor = '#757575';
                    compileButton.style.borderColor = '#757575';
                    try {
                        compileMode = 'local';
                        const healthUrl = getCompileHealthUrl();
                        const resp = await fetch(healthUrl, {
                            method: 'GET',
                            signal: AbortSignal.timeout(3000)
                        });
                        if (resp.ok) {
                            COMPILE_SERVER_URL = getCompileServerUrl();
                            console.log('[Intersector] 切換到本地編譯模式');
                        } else {
                            throw new Error('Server responded with ' + resp.status);
                        }
                    } catch (err) {
                        compileMode = 'online';
                        COMPILE_SERVER_URL = getCompileServerUrl();
                        alert('⚠️ 無法連接本地編譯伺服器\n\n' +
                              '請先執行「部署本地編譯器」下載的啟動腳本。\n' +
                              '（齒輪選單 → 部署本地編譯器）');
                        updateTheme(); // 回復原本外觀
                        return;
                    }
                } else {
                    compileMode = 'online';
                    COMPILE_SERVER_URL = getCompileServerUrl();
                    console.log('[Intersector] 切換到線上編譯模式');
                }

                // 清空快取
                clearCompileCache();

                // 持久化並更新外觀
                localStorage.setItem('tubitblock_compile_mode', compileMode);
                updateTheme();
            });

            // 初始化套用主題
            updateTheme();

            // Hover 效果同步
            toggleBtn.addEventListener('mouseenter', () => toggleBtn.style.opacity = '0.85');
            toggleBtn.addEventListener('mouseleave', () => toggleBtn.style.opacity = '1');
            compileButton.addEventListener('mouseenter', () => compileButton.style.opacity = '0.85');
            compileButton.addEventListener('mouseleave', () => compileButton.style.opacity = '1');

            uploadButton.parentNode.insertBefore(compileButton, uploadButton);
            uploadButton.parentNode.insertBefore(toggleBtn, compileButton);
            uploadButton.parentNode.insertBefore(nanoSelector, toggleBtn);
        }
        syncNanoBootloaderSelector();
    }

    function relabelBurnProgramButton() {
        const targetUrl = '/arduino-ide.html';
        const labels = Array.from(document.querySelectorAll('button, a, div, span'))
            .filter(el => el.textContent && el.textContent.trim() === '燒錄程式');

        labels.forEach(label => {
            const clickable = label.closest('button, a, [role="button"]') || label;
            if (clickable.dataset && clickable.dataset.tubitArduinoIdeLink === '1') return;

            label.textContent = 'Arduino IDE';
            label.title = '開啟 Arduino IDE 編譯頁面';
            label.style.color = '#fff';
            label.style.fontWeight = '700';
            label.style.opacity = '1';
            clickable.title = '開啟 Arduino IDE 編譯頁面';
            clickable.style.cursor = 'pointer';
            clickable.style.color = '#fff';
            clickable.style.opacity = '1';
            clickable.addEventListener('click', event => {
                event.preventDefault();
                event.stopPropagation();
                window.open(targetUrl, '_blank', 'noopener');
            }, true);

            if (clickable.dataset) {
                clickable.dataset.tubitArduinoIdeLink = '1';
            }
        });
    }

    // --- 首次使用導覽 ---
    const FIRST_USE_GUIDE_KEY = 'tubitblock_first_use_guide_v1_done';
    const forceGuideFromUrl = new URLSearchParams(window.location.search).get('guide') === '1';
    let guideState = null;
    let guideAutoStarted = false;
    let guideStartTimer = null;
    let guidePositionFrame = null;
    let highlightedGuideTarget = null;

    const GUIDE_STEPS = [
        {
            key: 'settings',
            title: '安裝 USB 驅動',
            body: '點右上角齒輪，再選「安裝驅動」，會直接下載網站內的 Windows 驅動壓縮檔。\n\n稍後連線時，如果瀏覽器詢問是否允許 TubitBlock 與裝置互動，請按「允許」。這是讓網頁使用 USB 序列埠所需的權限。'
        },
        {
            key: 'board',
            title: '選擇控制板',
            body: '點上方的控制板區，再從清單中選擇與你手上實體控制板相同的型號。板型不同時，編譯與燒錄方式也會不同。\n\n請直接選擇一塊控制板；選好並回到編輯區後，導覽會自動繼續。'
        },
        {
            key: 'connection',
            title: '連線控制板',
            body: '點「開始連線」；若尚未開啟連線視窗，請先點上方的「沒有連接」。\n\n在瀏覽器視窗選擇 USB Serial（COMxx）後按連線，再回到編輯區。COM 後面的數字會依電腦而不同；若瀏覽器詢問是否允許與裝置互動，請按「允許」。'
        },
        {
            key: 'blocks',
            title: 'Scratch 積木區',
            body: '中央是積木程式設計區。從左側拖曳積木到工作區，再把積木組合成要執行的流程。'
        },
        {
            key: 'code',
            title: 'C 語言對照區',
            body: '右上角會顯示積木自動產生的 C/C++ 程式碼，方便學習與核對。就算把這個區塊關閉，仍然可以正常編譯與上傳。'
        },
        {
            key: 'serial',
            title: '序列埠監控視窗',
            body: '右下角是序列埠監控視窗。它可以用來觀察控制板目前狀態、感測器數值，以及程式輸出的除錯訊息。'
        },
        {
            key: 'upload',
            title: '上傳到控制板',
            body: '積木完成後，點右上角的「上傳」，TubitBlock 會先編譯，再將程式燒錄到已連線的控制板。\n\n即使關閉 C/C++ 程式碼區塊，也可以正常上傳。'
        }
    ];

    function closestGuideControl(element) {
        if (!element) return null;
        return element.closest('button, a, [role="button"], [class*="menu-bar_hoverable_"], li') || element.parentElement || element;
    }

    function findGuideTextControl(text) {
        const candidates = document.querySelectorAll('li, button, a, [role="button"]');
        return Array.from(candidates).find(element => (element.textContent || '').trim() === text) || null;
    }

    function getGuideTarget(key) {
        if (key === 'settings') {
            return findGuideTextControl('安裝驅動')
                || closestGuideControl(document.querySelector('[class*="menu-bar_setting-icon_"]'));
        }
        if (key === 'board') {
            return closestGuideControl(document.querySelector('[class*="menu-bar_device-icon_"]'));
        }
        if (key === 'blocks') {
            return document.querySelector('[class*="gui_blocks-wrapper_"]')
                || document.querySelector('.blocklySvg');
        }
        if (key === 'code') {
            return document.querySelector('[class*="hardware_code-editor-wrapper_"]')
                || Array.from(document.querySelectorAll('span, div')).find(element =>
                    (element.textContent || '').trim() === '程式設計模式');
        }
        if (key === 'serial') {
            return document.querySelector('[class*="hardware_hardware-console-wrapper_"]')
                || document.querySelector('[class*="hardware_console-wrapper_"]');
        }
        if (key === 'connection') {
            return findGuideTextControl('開始連線') || closestGuideControl(
                document.querySelector('[class*="menu-bar_unconnected-icon_"], [class*="menu-bar_connected-icon_"]')
            );
        }
        if (key === 'upload') {
            return Array.from(document.querySelectorAll('[class*="hardware-header_upload-button_"]')).find(element =>
                /^(上傳|上传|Upload)$/i.test((element.textContent || '').trim())
            )
                || findGuideTextControl('上傳');
        }
        return null;
    }

    function getBoardLibraryDialog() {
        return Array.from(document.querySelectorAll('[role="dialog"]')).find(dialog =>
            dialog.querySelector('[class*="library_library-scroll-grid_"]') &&
            dialog.querySelector('div[class*="library-item_library-item_"][class*="library-item_featured-item_"]')
        ) || null;
    }

    function getSelectedBoardName() {
        const control = closestGuideControl(document.querySelector('[class*="menu-bar_device-icon_"]'));
        if (!control) return '';
        const name = (control.textContent || '').replace(/\s+/g, ' ').trim();
        if (!name || /未選擇|未选择|no device|select device/i.test(name)) return '';
        return name;
    }

    function setGuideOverlayVisible(visible) {
        const card = document.getElementById('tubit-first-use-card');
        const arrow = document.getElementById('tubit-guide-arrow');
        if (card) card.style.display = visible ? 'block' : 'none';
        if (!visible && arrow) arrow.style.display = 'none';
        if (!visible) clearGuideTarget();
    }

    function closeConnectionDialogForGuide() {
        const startButton = findGuideTextControl('開始連線');
        const dialog = startButton ? startButton.closest('[role="dialog"]') : null;
        if (!dialog) return;
        const closeButton = dialog.querySelector(
            '[role="button"][aria-label="Close"], [class*="close-button_close-button_"], ' +
            'button[title="Close"], [class*="modal_close-button_"]'
        );
        if (closeButton) closeButton.click();
    }

    function syncBoardGuideFlow() {
        if (!guideState || GUIDE_STEPS[guideState.index].key !== 'board') return;

        const boardDialogOpen = Boolean(getBoardLibraryDialog());
        if (boardDialogOpen) {
            guideState.boardPickerWasOpen = true;
            setGuideOverlayVisible(false);
            return;
        }

        if (guideState.boardSelectionPending && guideState.boardPickerWasOpen && getSelectedBoardName()) {
            const connectionIndex = GUIDE_STEPS.findIndex(step => step.key === 'connection');
            guideState.index = connectionIndex;
            guideState.boardSelectionPending = false;
            guideState.boardPickerWasOpen = false;
            setGuideOverlayVisible(true);
            renderFirstUseGuide();
            return;
        }

        if (guideState.boardPickerWasOpen) {
            guideState.boardPickerWasOpen = false;
            guideState.boardSelectionPending = false;
            setGuideOverlayVisible(true);
            renderFirstUseGuide();
        }
    }

    function handleBoardGuideClick(event) {
        if (!guideState || GUIDE_STEPS[guideState.index].key !== 'board') return;
        const dialog = getBoardLibraryDialog();
        if (!dialog || !dialog.contains(event.target) || event.target.closest('a')) return;

        const card = event.target.closest(
            'div[class*="library-item_library-item_"][class*="library-item_featured-item_"]'
        );
        if (!card) return;

        const nameElement = card.querySelector('[class*="library-item_library-item-name_"]');
        const boardName = (nameElement ? nameElement.textContent : '').trim();
        if (!boardName || /取消設備|取消设备|unselect device/i.test(boardName)) return;

        guideState.boardSelectionPending = true;
        setTimeout(syncBoardGuideFlow, 0);
        setTimeout(syncBoardGuideFlow, 400);
    }

    function ensureGuideElements() {
        if (!document.getElementById('tubit-first-use-guide-style')) {
            const style = document.createElement('style');
            style.id = 'tubit-first-use-guide-style';
            style.textContent = [
                '#tubit-first-use-card{position:fixed;z-index:1000002;width:min(340px,calc(100vw - 28px));box-sizing:border-box;background:#fff;color:#25324a;border:2px solid #4d97ff;border-radius:8px;box-shadow:0 10px 32px rgba(22,45,80,.28);padding:16px;font-family:"Helvetica Neue",Arial,sans-serif;}',
                '#tubit-first-use-card h2{font-size:18px;line-height:1.35;margin:0 0 8px;letter-spacing:0;color:#17233b;}',
                '#tubit-first-use-card p{font-size:14px;line-height:1.6;margin:0;white-space:pre-line;}',
                '#tubit-guide-progress{font-size:12px;color:#667085;margin-bottom:6px;}',
                '#tubit-guide-actions{display:flex;align-items:center;gap:8px;margin-top:14px;}',
                '#tubit-guide-actions button{min-height:34px;border:1px solid #c9d5e7;border-radius:6px;background:#fff;color:#24405f;padding:0 12px;font-size:13px;font-weight:700;cursor:pointer;}',
                '#tubit-guide-actions button:hover{background:#eef5ff;}',
                '#tubit-guide-actions .tubit-guide-primary{margin-left:auto;background:#2878d0;border-color:#2878d0;color:#fff;}',
                '#tubit-guide-actions .tubit-guide-primary:hover{background:#1768bd;}',
                '#tubit-guide-arrow{position:fixed;z-index:1000001;height:4px;background:#2878d0;transform-origin:0 50%;pointer-events:none;border-radius:2px;}',
                '#tubit-guide-arrow:after{content:"";position:absolute;right:-2px;top:-6px;border-left:12px solid #2878d0;border-top:8px solid transparent;border-bottom:8px solid transparent;}',
                '.tubit-guide-target{outline:4px solid #ffd23f!important;outline-offset:4px!important;box-shadow:0 0 0 8px rgba(77,151,255,.35)!important;}',
                '@media(max-width:600px){#tubit-first-use-card{padding:14px;}#tubit-first-use-card h2{font-size:16px;}#tubit-first-use-card p{font-size:13px;}}'
            ].join('');
            document.head.appendChild(style);
        }

        let card = document.getElementById('tubit-first-use-card');
        if (!card) {
            card = document.createElement('section');
            card.id = 'tubit-first-use-card';
            card.setAttribute('role', 'dialog');
            card.setAttribute('aria-live', 'polite');
            card.innerHTML =
                '<div id="tubit-guide-progress"></div>' +
                '<h2 id="tubit-guide-title"></h2>' +
                '<p id="tubit-guide-body"></p>' +
                '<div id="tubit-guide-actions">' +
                    '<button type="button" id="tubit-guide-skip">略過</button>' +
                    '<button type="button" id="tubit-guide-prev">上一步</button>' +
                    '<button type="button" id="tubit-guide-next" class="tubit-guide-primary">下一步</button>' +
                '</div>';
            document.body.appendChild(card);

            card.querySelector('#tubit-guide-skip').addEventListener('click', () => closeFirstUseGuide(true));
            card.querySelector('#tubit-guide-prev').addEventListener('click', () => {
                if (!guideState) return;
                guideState.index = Math.max(0, guideState.index - 1);
                renderFirstUseGuide();
            });
            card.querySelector('#tubit-guide-next').addEventListener('click', () => {
                if (!guideState) return;
                if (guideState.index >= GUIDE_STEPS.length - 1) {
                    closeFirstUseGuide(true);
                    return;
                }
                if (GUIDE_STEPS[guideState.index].key === 'connection') {
                    closeConnectionDialogForGuide();
                }
                guideState.index += 1;
                renderFirstUseGuide();
            });
        }

        let arrow = document.getElementById('tubit-guide-arrow');
        if (!arrow) {
            arrow = document.createElement('div');
            arrow.id = 'tubit-guide-arrow';
            document.body.appendChild(arrow);
        }
        return { card, arrow };
    }

    function clearGuideTarget() {
        if (highlightedGuideTarget) {
            highlightedGuideTarget.classList.remove('tubit-guide-target');
            highlightedGuideTarget = null;
        }
    }

    function closeFirstUseGuide(markDone) {
        clearGuideTarget();
        const card = document.getElementById('tubit-first-use-card');
        const arrow = document.getElementById('tubit-guide-arrow');
        if (card) card.remove();
        if (arrow) arrow.remove();
        guideState = null;
        if (markDone) localStorage.setItem(FIRST_USE_GUIDE_KEY, '1');
    }

    function positionFirstUseGuide() {
        if (!guideState) return;
        const elements = ensureGuideElements();
        const card = elements.card;
        const arrow = elements.arrow;
        const step = GUIDE_STEPS[guideState.index];

        if (step.key === 'board' && getBoardLibraryDialog()) {
            setGuideOverlayVisible(false);
            return;
        }
        setGuideOverlayVisible(true);

        const target = getGuideTarget(step.key);

        clearGuideTarget();
        if (!target || !target.getBoundingClientRect) {
            card.style.left = Math.max(14, (window.innerWidth - card.offsetWidth) / 2) + 'px';
            card.style.top = Math.max(76, (window.innerHeight - card.offsetHeight) / 2) + 'px';
            arrow.style.display = 'none';
            return;
        }

        highlightedGuideTarget = target;
        target.classList.add('tubit-guide-target');

        const rect = target.getBoundingClientRect();
        const cardWidth = card.offsetWidth;
        const cardHeight = card.offsetHeight;
        const margin = 18;
        let left;
        let top;

        if (rect.top < 100 && rect.bottom + margin + cardHeight < window.innerHeight) {
            left = rect.left + rect.width / 2 - cardWidth / 2;
            top = rect.bottom + margin;
        } else if (rect.left > cardWidth + margin) {
            left = rect.left - cardWidth - margin;
            top = rect.top + rect.height / 2 - cardHeight / 2;
        } else if (window.innerWidth - rect.right > cardWidth + margin) {
            left = rect.right + margin;
            top = rect.top + rect.height / 2 - cardHeight / 2;
        } else {
            left = window.innerWidth - cardWidth - 18;
            top = Math.min(Math.max(86, rect.top + 24), window.innerHeight - cardHeight - 18);
        }

        left = Math.max(14, Math.min(left, window.innerWidth - cardWidth - 14));
        top = Math.max(14, Math.min(top, window.innerHeight - cardHeight - 14));
        card.style.left = left + 'px';
        card.style.top = top + 'px';

        const cardRect = card.getBoundingClientRect();
        const startX = cardRect.left + cardRect.width / 2;
        const startY = cardRect.top + cardRect.height / 2;
        const endX = Math.max(rect.left, Math.min(startX, rect.right));
        const endY = Math.max(rect.top, Math.min(startY, rect.bottom));
        const dx = endX - startX;
        const dy = endY - startY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 24) {
            arrow.style.display = 'none';
        } else {
            arrow.style.display = 'block';
            arrow.style.left = startX + 'px';
            arrow.style.top = startY + 'px';
            arrow.style.width = Math.max(18, distance - 8) + 'px';
            arrow.style.transform = 'rotate(' + Math.atan2(dy, dx) + 'rad)';
        }
    }

    function scheduleGuidePosition() {
        if (!guideState || guidePositionFrame) return;
        guidePositionFrame = requestAnimationFrame(() => {
            guidePositionFrame = null;
            positionFirstUseGuide();
        });
    }

    function renderFirstUseGuide() {
        if (!guideState) return;
        const elements = ensureGuideElements();
        const step = GUIDE_STEPS[guideState.index];
        const nextButton = elements.card.querySelector('#tubit-guide-next');
        elements.card.querySelector('#tubit-guide-progress').textContent =
            '新手導覽 ' + (guideState.index + 1) + ' / ' + GUIDE_STEPS.length;
        elements.card.querySelector('#tubit-guide-title').textContent = step.title;
        elements.card.querySelector('#tubit-guide-body').textContent = step.body;
        elements.card.querySelector('#tubit-guide-prev').style.visibility =
            guideState.index === 0 ? 'hidden' : 'visible';
        nextButton.style.display = step.key === 'board' ? 'none' : 'inline-block';
        nextButton.textContent =
            guideState.index === GUIDE_STEPS.length - 1 ? '完成' : '下一步';
        syncBoardGuideFlow();
        scheduleGuidePosition();
    }

    function shouldShowFirstUseGuide() {
        return !document.documentElement.hasAttribute('data-tubit-mobile');
    }

    function startFirstUseGuide(force) {
        if (!shouldShowFirstUseGuide()) return;
        if (!force && localStorage.getItem(FIRST_USE_GUIDE_KEY) === '1') return;
        if (guideState) closeFirstUseGuide(false);
        guideAutoStarted = true;
        guideState = { index: 0 };
        renderFirstUseGuide();
    }

    function injectGuideMenuItem() {
        if (!shouldShowFirstUseGuide()) return;
        const menus = document.querySelectorAll('ul[class*="menu_menu"]');
        menus.forEach(menu => {
            if (menu.querySelector('#tubit-first-use-guide-menu')) return;
            const text = menu.textContent || '';
            if (!/安裝驅動|Install driver|檢查更新|Check update/i.test(text)) return;
            const template = menu.querySelector('li[class*="menu_menu-item"]');
            if (!template) return;

            const item = template.cloneNode(true);
            item.id = 'tubit-first-use-guide-menu';
            item.style.display = 'list-item';
            item.style.listStyleType = 'none';
            const spans = item.querySelectorAll('span');
            if (spans.length) spans[spans.length - 1].textContent = '新手導覽';
            else item.textContent = '新手導覽';
            item.querySelectorAll('img, svg').forEach(icon => { icon.style.display = 'none'; });
            item.addEventListener('click', event => {
                event.preventDefault();
                event.stopPropagation();
                startFirstUseGuide(true);
            }, true);
            menu.appendChild(item);
        });
    }

    function scheduleFirstUseGuide() {
        if (!shouldShowFirstUseGuide() || guideAutoStarted || guideStartTimer) return;
        if (!forceGuideFromUrl && localStorage.getItem(FIRST_USE_GUIDE_KEY) === '1') return;
        guideStartTimer = setTimeout(() => {
            guideStartTimer = null;
            if (document.querySelector('[class*="menu-bar_setting-icon_"]')) {
                startFirstUseGuide(forceGuideFromUrl);
            } else {
                scheduleFirstUseGuide();
            }
        }, 700);
    }

    window.addEventListener('resize', scheduleGuidePosition);
    window.addEventListener('scroll', scheduleGuidePosition, true);
    document.addEventListener('click', handleBoardGuideClick, true);

    // 使用 MutationObserver 監聽 DOM 變化，確保切換設備後依然能注入按鈕
    const observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
            if (mutation.addedNodes.length > 0 || mutation.type === 'characterData') {
                // 節流檢查，避免過多查詢
                injectCompileButton();
                relabelBurnProgramButton();
                injectGuideMenuItem();
                scheduleFirstUseGuide();
                syncBoardGuideFlow();
                scheduleGuidePosition();
            }
        }
    });

    // 等待 body 出現後開始監聽
    if (document.body) {
        observer.observe(document.body, { childList: true, characterData: true, subtree: true });
        injectCompileButton();
        relabelBurnProgramButton();
        injectGuideMenuItem();
        scheduleFirstUseGuide();
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            observer.observe(document.body, { childList: true, characterData: true, subtree: true });
            injectCompileButton();
            relabelBurnProgramButton();
            injectGuideMenuItem();
            scheduleFirstUseGuide();
        });
    }
    // ----------------------------------------


    /**
     * 為 :20111 (Link server) URL 建立一個假的 WebSocket 物件。
     * 真實的 WebSocket 連線會因為 Link server 不存在而失敗，導致 GUI 顯示
     * 「請安裝 TUbitBlock Link」的對話框。
     * 假的 WS 立即模擬連線成功 (onopen)，並攔截所有 send() 呼叫。
     */
    function createFakeLinkWebSocket(url) {
        const fakeWs = new EventTarget();
        fakeWs.url = url;
        fakeWs.readyState = 0; // CONNECTING
        fakeWs.CONNECTING = 0; fakeWs.OPEN = 1; fakeWs.CLOSING = 2; fakeWs.CLOSED = 3;
        fakeWs.onopen = null; fakeWs.onclose = null; fakeWs.onerror = null; fakeWs.onmessage = null;
        fakeWs.bufferedAmount = 0; fakeWs.extensions = ''; fakeWs.protocol = ''; fakeWs.binaryType = 'blob';

        // 用 property setter 讓 on* 屬性透過 addEventListener 註冊，
        // 避免 dispatchEvent 重複觸發（舊做法會讓 addEventListener + onmessage 同時存在時訊息重複）
        ['open', 'close', 'error', 'message'].forEach(type => {
            let _h = null;
            Object.defineProperty(fakeWs, 'on' + type, {
                get() { return _h; },
                set(fn) {
                    if (_h) fakeWs.removeEventListener(type, _h);
                    _h = fn;
                    if (fn) fakeWs.addEventListener(type, fn);
                },
                configurable: true
            });
        });

        fakeWs.send = function (data) {
            try {
                const json = JSON.parse(data);
                if (json && json.method) {
                    console.log('[Intersector] Outgoing JSON-RPC Method:', json.method);
                    const method = json.method.replace('serialport/', '');
                    if (method === 'upload')   { handleInterceptedUpload(fakeWs, json);   return; }
                    if (method === 'discover') { handleInterceptedDiscover(fakeWs, json); return; }
                    if (method === 'connect')  { handleInterceptedConnect(fakeWs, json);  return; }
                    if (method === 'read')     { handleInterceptedRead(fakeWs, json);    return; }
                    if (method === 'write')    { handleInterceptedWrite(fakeWs, json);   return; }
                    if (method === 'disconnect') { handleInterceptedDisconnect(fakeWs, json); return; }
                }
            } catch (e) {}
            console.log('[Intersector] Unhandled WS send:', data);
        };

        fakeWs.close = function () {
            fakeWs.readyState = 3;
            fakeWs.dispatchEvent(new CloseEvent('close', { wasClean: true, code: 1000 }));
        };

        // 模擬立即連線成功
        setTimeout(function () {
            fakeWs.readyState = 1; // OPEN
            fakeWs.dispatchEvent(new Event('open'));
        }, 50);

        return fakeWs;
    }

    function HookedWebSocket(url, protocols) {
        console.log('[Intersector] WebSocket Attempt:', url);
        if (url.includes(':20111')) {
            console.log('[Intersector] Intercepting Link WebSocket, using fake WS (no real connection)');
            return createFakeLinkWebSocket(url);
        }
        return new OriginalWebSocket(url, protocols);
    }

    HookedWebSocket.prototype = OriginalWebSocket.prototype;
    window.WebSocket = HookedWebSocket;

    // 輔助函式：注入訊息回 GUI
    function injectMessage(ws, data) {
        const event = new MessageEvent('message', {
            data: JSON.stringify(data)
        });
        console.log('[Intersector] Injecting message to GUI:', data.method || 'response', data.method === 'onMessage' ? '(serial data)' : data);
        // dispatchEvent 已被覆寫，內部會自動呼叫 onmessage，無需額外呼叫
        ws.dispatchEvent(event);
    }

    async function handleInterceptedDiscover(ws, originalRequest) {
        // 模擬發現一個設備
        injectMessage(ws, {
            jsonrpc: "2.0",
            method: "didDiscoverPeripheral",
            params: {
                peripheralId: "web-serial-device",
                name: "Web Serial (瀏覽器直通)",
                rssi: -50
            }
        });
    }

    async function handleInterceptedConnect(ws, originalRequest) {
        const { id } = originalRequest;
        const bridge = window.tubitBleOta;
        if (bridge?.installing()) {
            injectMessage(ws, {jsonrpc:'2.0',id,error:{message:'USB 正在安裝 OTA 韌體，請等燒錄完成。'}});
            return;
        }
        if (bridge?.selected(getCurrentBoardLabel())) {
            ws.bleOta = true;
            try {
                await bridge.connect(ws, () => notifyBleUnplug(ws));
                injectMessage(ws, { jsonrpc: '2.0', id, result: null });
            } catch (error) {
                ws.bleOta = false;
                injectMessage(ws, { jsonrpc: '2.0', id, error: { message: error.message } });
            }
            return;
        }
        if (ws.bleOta) {
            bridge?.disconnect(ws);
            ws.bleOta = false;
        }
        try {
            if (!window.serialManager) throw new Error("SerialManager not initialized");

            if (window.serialManager.isOpen) {
                // 驗證現有連線是否真的有效（防止 isOpen 旗標不一致）
                try {
                    // 嘗試存取 port 的 readable 來驗證連線是否活著
                    if (!window.serialManager.port || !window.serialManager.port.readable) {
                        console.warn('[Intersector] isOpen=true 但 port 已失效，強制重連...');
                        window.serialManager.isOpen = false; // 修正旗標
                        // 往下走到重連邏輯
                    } else {
                        console.log('[Intersector] 序列埠已開啟且有效，直接回報連線成功。');
                        // 跳到設定 callback 的部分
                        setupCallbacksAndRespond();
                        return;
                    }
                } catch (validationErr) {
                    console.warn('[Intersector] 連線驗證失敗，強制重連...', validationErr);
                    window.serialManager.isOpen = false;
                }
            }

            // --- 重連邏輯（全新連線 或 斷線後重連）---
            console.log('[Intersector] 嘗試連線 Web Serial...');

            // 優先嘗試 reconnect()：使用 getPorts() 自動取得已授權的 port
            // 這個方法不需要 User Gesture，適合從 JSON-RPC dispatch chain 呼叫
            let connected = false;
            try {
                connected = await window.serialManager.reconnect(115200);
            } catch (reconnectErr) {
                console.warn('[Intersector] reconnect() 失敗:', reconnectErr.message);
            }

            if (!connected) {
                // reconnect() 沒有成功（沒有已授權的 port 或全部開啟失敗）
                // 退路：嘗試 requestPort()（需要 User Gesture）
                console.log('[Intersector] 自動重連失敗，嘗試 requestPort()...');
                try {
                    await window.serialManager.requestPort();
                    await window.serialManager.open(115200);
                } catch (requestErr) {
                    if (requestErr.name === 'SecurityError') {
                        throw new Error(
                            '無法自動重新連接。請重新整理頁面後再試。\n' +
                            '（原因：瀏覽器安全限制，需要使用者手勢才能請求串口權限）'
                        );
                    }
                    throw requestErr;
                }
            }

            console.log('[Intersector] 連線成功！');

            setupCallbacksAndRespond();

        } catch (e) {
            console.error('[Intersector] 連線失敗:', e);
            injectMessage(ws, {
                jsonrpc: "2.0",
                id: id,
                error: { message: e.message }
            });
        }

        function setupCallbacksAndRespond() {
            // 連線成功後，設定 serial data callback 以便之後 read 時轉發資料
            activeFakeWs = ws;

            // 監聽 USB 斷線，主動通知 GUI，並嘗試延遲自動重連
            window.serialManager.onDisconnected = function () {
                isSerialReading = false;
                console.warn('[Intersector] USB 裝置已拔除，通知 GUI 斷線');

                // 通知 GUI 顯示斷線狀態
                if (activeFakeWs) {
                    injectMessage(activeFakeWs, {
                        jsonrpc: "2.0",
                        method: "peripheralUnplug",
                        params: {}
                    });
                    // 注意：不再清除 activeFakeWs，保留引用供後續重連時使用
                }
            };

            window.serialManager.onDataReceived = function (value) {
                if (!isSerialReading || isUploading) return;
                if (!activeFakeWs) return;
                // 將 Uint8Array 轉為 base64（符合 OpenBlock Link 原始協議）
                let binary = '';
                for (let i = 0; i < value.length; i++) {
                    binary += String.fromCharCode(value[i]);
                }
                const base64 = btoa(binary);
                injectMessage(activeFakeWs, {
                    jsonrpc: "2.0",
                    method: "onMessage",
                    params: {
                        encoding: 'base64',
                        message: base64
                    }
                });
            };

            injectMessage(ws, {
                jsonrpc: "2.0",
                id: id,
                result: null
            });
        }
    }

    // --- Serial Read：GUI 通知開始接收串口資料 ---
    async function handleInterceptedRead(ws, originalRequest) {
        if (ws.bleOta) return;
        isSerialReading = true;
        console.log('[Intersector] Serial Read 已啟動，開始轉發串口資料到 GUI');
        // read 是 notification，不需要 id 回覆
    }

    // --- Serial Write：GUI 發送資料到串口 ---
    async function handleInterceptedWrite(ws, originalRequest) {
        const { id, params } = originalRequest;
        if (ws.bleOta) {
            if (id != null) injectMessage(ws, {
                jsonrpc: '2.0', id, error: { message: '序列埠監控需要 USB 連線。' }
            });
            return;
        }
        try {
            if (!window.serialManager || !window.serialManager.isOpen) {
                throw new Error('序列埠尚未連線');
            }
            const { message, encoding } = params;
            let bytes;
            if (encoding === 'base64') {
                const binary = atob(message);
                bytes = new Uint8Array(binary.length);
                for (let i = 0; i < binary.length; i++) {
                    bytes[i] = binary.charCodeAt(i);
                }
            } else {
                bytes = new TextEncoder().encode(message);
            }
            await window.serialManager.write(bytes);
            injectMessage(ws, {
                jsonrpc: "2.0",
                id: id,
                result: bytes.length
            });
        } catch (e) {
            console.error('[Intersector] Serial Write 失敗:', e);
            injectMessage(ws, {
                jsonrpc: "2.0",
                id: id,
                error: { message: e.message }
            });
        }
    }

    // --- Disconnect：斷開串口連線 ---
    async function handleInterceptedDisconnect(ws, originalRequest) {
        const { id } = originalRequest;
        if (ws.bleOta) {
            window.tubitBleOta?.disconnect(ws);
            ws.bleOta = false;
            if (id != null) injectMessage(ws, { jsonrpc: '2.0', id, result: null });
            return;
        }
        isSerialReading = false;
        activeFakeWs = null;
        if (window.serialManager) {
            // 徹底清理所有 callback
            window.serialManager.onDataReceived = null;
            window.serialManager.onDisconnected = null;
            if (window.serialManager.isOpen) {
                try {
                    await window.serialManager.close();
                } catch (closeErr) {
                    console.warn('[Intersector] 關閉序列埠時發生錯誤（忽略）:', closeErr.message);
                }
            }
        }
        console.log('[Intersector] 序列埠已斷開，所有 callback 已清除');
        if (id) {
            injectMessage(ws, {
                jsonrpc: "2.0",
                id: id,
                result: null
            });
        }
    }

    // --- Phase 3: handleCompileOnly ---
    // 簡易的程式碼 hash（用來判斷是否需要重新編譯）
    function simpleHash(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const chr = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + chr;
            hash |= 0;
        }
        return hash.toString(36);
    }

    function normalizeCompileCode(code) {
        return (code || '').replace(/\u00A0/g, ' ');
    }

    function hasArduinoEntrypoints(code) {
        return /\bvoid\s+setup\s*\(/.test(code) && /\bvoid\s+loop\s*\(/.test(code);
    }

    function findSuspiciousHeader(code) {
        const match = code.match(/^\s*#\s*include\s*[<"]([A-Za-z])\.h[>"]/m);
        return match ? `${match[1]}.h` : null;
    }

    function validateCompileCode(code) {
        const normalized = normalizeCompileCode(code);
        const trimmed = normalized.trim();

        if (trimmed.length < 20) {
            return { ok: false, code: normalized, reason: 'empty' };
        }

        if (!hasArduinoEntrypoints(trimmed)) {
            return { ok: false, code: normalized, reason: 'missing-entrypoints' };
        }

        const suspiciousHeader = findSuspiciousHeader(trimmed);
        if (suspiciousHeader) {
            return { ok: false, code: normalized, reason: 'suspicious-header', header: suspiciousHeader };
        }

        return { ok: true, code: normalized };
    }

    function getCompileCodeError(validation) {
        if (validation.reason === 'missing-entrypoints') {
            return '程式碼不完整（找不到完整的 void setup() 與 void loop()）。請切換到程式碼檢視後再試。';
        }

        if (validation.reason === 'suspicious-header') {
            return `偵測到可疑標頭檔 #include <${validation.header}>。這通常是抓到錯誤的程式碼片段，或原始碼裡有打錯的 include；請切換到程式碼檢視確認後再試。`;
        }

        return '無法從編輯器取得程式碼。請確認已選擇裝置並切換到程式碼檢視。';
    }

    function extractFqbnValue(value) {
        if (!value) return null;
        if (typeof value === 'string') return value.trim() || null;
        if (typeof value !== 'object') return null;
        if (typeof value.linux === 'string') return value.linux.trim() || null;
        if (typeof value.win32 === 'string') return value.win32.trim() || null;
        if (typeof value.darwin === 'string') return value.darwin.trim() || null;
        const first = Object.values(value).find(item => typeof item === 'string' && item.trim());
        return first ? first.trim() : null;
    }

    function inferBoardFqbnFromGUI() {
        const label = getCurrentBoardLabel().toLowerCase();

        if (/esp32[- ]?c3|c3[- ]?02u/.test(label)) return 'esp32:esp32:esp32c3';
        if (/tu:?bit|tubit|esp32/.test(label)) return 'esp32:esp32:esp32';
        if (/mega/.test(label)) return 'arduino:avr:mega';
        if (/nano/.test(label)) return getSelectedNanoProfile().fqbn;
        if (/uno/.test(label)) return 'arduino:avr:uno';
        return resolveEffectiveBoardFqbn(lastKnownBoardFqbn);
    }

    function getUploadBoardFqbn(params) {
        const requested = extractFqbnValue(params && params.config && params.config.fqbn)
            || extractFqbnValue(params && (params.fqbn || params.board))
            || inferBoardFqbnFromGUI();
        return resolveEffectiveBoardFqbn(requested);
    }

    function decodeUploadCode(params, logger) {
        if (!params || typeof params.message !== 'string' || !params.message) return null;
        try {
            let code;
            if (String(params.encoding || '').toLowerCase() === 'base64') {
                const binary = atob(params.message);
                const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
                code = new TextDecoder('utf-8').decode(bytes);
            } else {
                code = params.message;
            }

            const validation = validateCompileCode(code);
            if (validation.ok) return validation.code;
            if (logger) logger(`[Debug] GUI 上傳請求中的程式碼未通過驗證: ${getCompileCodeError(validation)}`);
        } catch (err) {
            if (logger) logger(`[Debug] 無法解碼 GUI 上傳請求: ${err.message}`);
        }
        return null;
    }

    function isCodePanelVisible() {
        const panel = document.querySelector('[class*="hardware_code-editor-wrapper_"]');
        if (panel && panel.offsetParent !== null) return true;
        return Array.from(document.querySelectorAll('.ace_editor, .monaco-editor'))
            .some(editor => editor.offsetParent !== null);
    }

    // 從 GUI 取得當前的程式碼與 board 設定
    async function getCurrentCodeFromGUI(logger) {
        if (logger) logger(`[Debug] 啟動智慧掃描所有程式碼視窗...`);
        let bestCode = '';
        let bestLength = 0;

        const considerCandidate = (label, rawCode) => {
            const code = normalizeCompileCode(rawCode);
            const validation = validateCompileCode(code);

            if (!validation.ok) {
                if (code.trim().length > 0 && logger) {
                    logger(`[Debug] 略過 ${label}: ${getCompileCodeError(validation)}`);
                }
                return;
            }

            if (code.length > bestLength) {
                bestLength = code.length;
                bestCode = code;
            }
        };

        // 1. 抓取畫面上所有的 Ace Editor 實例 (舊版相容)
        const aceEditors = document.querySelectorAll('.ace_editor');
        aceEditors.forEach((aceEl, idx) => {
            if (aceEl && aceEl.env && aceEl.env.editor) {
                const code = aceEl.env.editor.getValue() || '';
                const isVisible = aceEl.offsetParent !== null;
                if (logger) logger(`[Debug] 找到 Ace 視窗 ${idx} (可見: ${isVisible}), 長度: ${code.length}`);
                considerCandidate(`Ace 視窗 ${idx}`, code);
            }
        });

        // 2. 抓取 Monaco Editor 實例 (OpenBlock / TubitBlockWeb 新版右側視窗所用)
        try {
            if (window.monaco && window.monaco.editor) {
                const models = window.monaco.editor.getModels();
                models.forEach((model, idx) => {
                    const code = model.getValue() || '';
                    if (logger) logger(`[Debug] 找到 Monaco 視窗模型 ${idx}, 長度: ${code.length}`);
                    considerCandidate(`Monaco 視窗模型 ${idx}`, code);
                });
            } else {
                if (logger) logger(`[Debug] 未在全域找到 window.monaco 物件`);
            }
        } catch (e) {
            if (logger) logger(`[Debug] 掃描 Monaco 時發生錯誤: ${e.message}`);
        }

        // 如果成功抓到完整 sketch，就直接回傳，不再經過複雜的切換手續！
        if (bestCode) {
            if (logger) logger(`[Debug] 智慧掃描完成，採用視窗中找到的完整 sketch (${bestLength} 字元)`);
            return bestCode;
        }

        // --- 若以上都失敗，再使用終極保險：隱形切換分頁大法 ---
        const aceEl = document.querySelector('.ace_editor');
        const isCodeMode = aceEl && aceEl.offsetParent !== null;

        if (!isCodeMode) {
            try {
                const ALL_TABS = document.querySelectorAll('.react-tabs__tab');
                let codeTab = null;
                let blocksTab = null;

                ALL_TABS.forEach(tab => {
                    if (tab.textContent.includes('代碼') || tab.textContent.includes('程式碼') || tab.textContent.includes('Code')) {
                        codeTab = tab;
                    } else if (tab.textContent.includes('積木') || tab.textContent.includes('Blocks')) {
                        blocksTab = tab;
                    }
                });

                if (codeTab && blocksTab) {
                    if (logger) logger(`[Debug] DOM 找不到合理代碼，啟動終極絕招：隱形切換分頁...`);
                    codeTab.click();
                    await new Promise(resolve => setTimeout(resolve, 80));

                    const currentAce = document.querySelector('.ace_editor');
                    if (currentAce && currentAce.env && currentAce.env.editor) {
                        const freshCode = currentAce.env.editor.getValue();
                        if (logger) logger(`[Debug] 切換後成功讀取，新鮮代碼長度: ${freshCode ? freshCode.length : 0}`);
                        blocksTab.click();

                        const validation = validateCompileCode(freshCode);
                        if (validation.ok) {
                            return validation.code;
                        }
                        if (freshCode && freshCode.trim().length > 0 && logger) {
                            logger(`[Debug] 切換後代碼仍不完整: ${getCompileCodeError(validation)}`);
                        }
                    } else {
                        blocksTab.click();
                    }
                }
            } catch (err) {
                 if (logger) logger(`[Debug] 隱形切換分頁出錯: ${err.message}`);
            }
        }

        // 備援：DOM 行抓取（只含可見行，可能不完整）
        const aceLines = document.querySelectorAll('.ace_line');
        if (aceLines.length > 0) {
            // 替換掉 non-breaking space (\xA0) 為一般空白，否則 C++ 編譯會報錯 "extended character..."
            const code = Array.from(aceLines).map(l => l.textContent.replace(/\u00A0/g, ' ')).join('\n');
            const validation = validateCompileCode(code);
            if (validation.ok) return validation.code;
            if (logger) logger(`[Debug] 略過 Ace DOM 可見行: ${getCompileCodeError(validation)}`);
        }

        // 如果沒有 Ace editor，退路：嘗試取得 Monaco editor 內容
        const monacoLines = document.querySelectorAll('.view-line');
        if (monacoLines.length > 0) {
            const code = Array.from(monacoLines).map(l => l.textContent.replace(/\u00A0/g, ' ')).join('\n');
            const validation = validateCompileCode(code);
            if (validation.ok) return validation.code;
            if (logger) logger(`[Debug] 略過 Monaco DOM 可見行: ${getCompileCodeError(validation)}`);
        }

        // 再退一步，如果只有純 text layer (雖然這會失去換行，但留作備用)
        const codeEditor = document.querySelector('.ace_text-layer');
        if (codeEditor) {
            const validation = validateCompileCode(codeEditor.textContent || '');
            if (validation.ok) return validation.code;
            if (logger) logger(`[Debug] 略過 Ace text layer: ${getCompileCodeError(validation)}`);
        }

        return null;
    }

    async function handleCompileOnly(buttonElement) {
        if (isUploading) {
            alert('正在燒錄中，請等待燒錄完成後再編譯。');
            return;
        }
        if (isCompiling) {
            console.log('[Intersector] 正在編譯中，請稍候...');
            return;
        }
        isCompiling = true;

        const originalText = buttonElement.querySelector('span')?.textContent || '編譯';
        const textSpan = buttonElement.querySelector('span');

        // 建立或顯示懸浮日誌視窗
        let consoleBox = document.getElementById('tubit-compile-console');
        let consoleText = document.getElementById('tubit-compile-text');
        if (!consoleBox) {
            consoleBox = document.createElement('div');
            consoleBox.id = 'tubit-compile-console';
            consoleBox.style.cssText = `
                position: fixed; bottom: 20px; right: 20px; width: 450px; height: 300px;
                background: rgba(30, 30, 30, 0.95); color: #00ff00; font-family: monospace; font-size: 13px;
                border: 1px solid #555; border-radius: 8px; z-index: 999999;
                display: flex; flex-direction: column; box-shadow: 0 4px 15px rgba(0,0,0,0.5);
                backdrop-filter: blur(4px); transition: opacity 0.3s;
            `;
            
            const header = document.createElement('div');
            header.style.cssText = `
                display: flex; justify-content: space-between; align-items: center;
                background: #333; padding: 6px 12px; border-radius: 8px 8px 0 0;
                font-family: sans-serif; font-size: 13px; color: #ddd; font-weight: bold;
            `;
            header.innerHTML = `<span>⚙️ 編譯進度</span><span id="tubit-compile-close" style="cursor: pointer; font-size: 16px;">&times;</span>`;
            
            consoleText = document.createElement('div');
            consoleText.id = 'tubit-compile-text';
            consoleText.style.cssText = `
                flex: 1; padding: 12px; overflow-y: auto; white-space: pre-wrap; word-break: break-all;
            `;

            consoleBox.appendChild(header);
            consoleBox.appendChild(consoleText);
            document.body.appendChild(consoleBox);

            document.getElementById('tubit-compile-close').addEventListener('click', () => {
                consoleBox.style.display = 'none';
            });
        }
        
        consoleBox.style.display = 'flex';
        consoleBox.style.opacity = '1';
        consoleText.innerHTML = ''; // 清空上次的紀錄

        const appendLog = (msg, isError=false) => {
            const line = document.createElement('div');
            // 濾除 arduino-cli stdout 中的 ANSI escape codes (例如 \x1B[92m) 以免在純文字 div 中顯示亂碼
            const cleanMsg = msg.replace(/[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g, '');
            line.textContent = cleanMsg;
            
            if (isError || cleanMsg.includes('❌') || cleanMsg.includes('失敗')) line.style.color = '#ff4d4f';
            else if (cleanMsg.includes('✅')) line.style.color = '#52c41a';
            else if (cleanMsg.includes('⏳')) line.style.color = '#faad14';
            
            consoleText.appendChild(line);
            consoleText.scrollTop = consoleText.scrollHeight;
        };

        const hideConsole = () => {
            if (consoleBox) {
                consoleBox.style.opacity = '0';
                setTimeout(() => consoleBox.style.display = 'none', 300);
            }
        };

        // GUI 訊息輸出：透過 activeFakeWs 送 uploadStdout，讓使用者在 GUI 中看到訊息
        const ws = activeFakeWs;
        const logger = (msg, isErr=false) => {
            console.log('[WebFlasher]', msg);
            appendLog(msg, isErr);
            if (ws) {
                const colorCode = isErr ? '\x1b[31m' : '\x1b[36m';
                injectMessage(ws, {
                    jsonrpc: "2.0",
                    method: "uploadStdout",
                    params: { message: `${colorCode}[WebFlasher] ${msg}\n\x1b[0m` }
                });
            }
        };

        try {
            // 更新按鈕狀態
            if (textSpan) textSpan.textContent = '⏳ 編譯中...';
            buttonElement.style.opacity = '0.7';
            buttonElement.style.pointerEvents = 'none';

            // 若有 ws，先送一個空 result 讓 GUI 顯示 console 面板
            if (ws) {
                injectMessage(ws, {
                    jsonrpc: "2.0",
                    id: 'compile-only-' + Date.now(),
                    result: null
                });
                await new Promise(resolve => setTimeout(resolve, 200));
            }

            // 取得當前程式碼
            const currentCode = await getCurrentCodeFromGUI(logger);
            if (!currentCode || currentCode.trim().length < 20) {
                throw new Error('無法從編輯器取得程式碼。請確認已選擇裝置並切換到程式碼檢視。');
            }
            if (!currentCode.includes('void setup') && !currentCode.includes('void loop')) {
                throw new Error('程式碼不完整（找不到 void setup 或 void loop）。請切換到程式碼檢視後再試。');
            }

            const codeHash = simpleHash(currentCode);
            const boardFqbn = inferBoardFqbnFromGUI();
            if (!boardFqbn) {
                throw new Error('無法判斷控制板。請先從上方控制板區選擇與手上相同的板子。');
            }
            
            // 如果程式碼沒有變更且已有快取，直接跳過
            if (cachedArtifacts && cachedCodeHash === codeHash && cachedBoardFqbn === boardFqbn) {
                logger('程式碼未變更，使用快取的編譯結果 ✅');
                if (textSpan) textSpan.textContent = '✅ 已編譯';
                setTimeout(() => { if (textSpan) textSpan.textContent = originalText; }, 2000);
                setTimeout(() => hideConsole(), 3000);
                return;
            }

            const modeLabel = compileMode === 'local' ? '本地' : '雲端';
            logger(`正在發起${modeLabel}編譯 (${COMPILE_SERVER_URL})...`);
            logger(`⏳ 等待${modeLabel}編譯中，請稍候...（依程式複雜度，約需 30 秒至 2 分鐘）`);

            // 每 15 秒送一次提示
            let waitSecs = 15;
            const compileHeartbeat = setInterval(() => {
                logger(`⏳ 仍在編譯中，已等待約 ${waitSecs} 秒，請繼續等候...`);
                waitSecs += 15;
            }, 15000);

            let response;
            try {
                response = await fetch(COMPILE_SERVER_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        code: currentCode,
                        fqbn: boardFqbn,
                        board: boardFqbn
                    })
                });
            } catch (fetchErr) {
                if (compileMode === 'local') {
                    throw new Error('無法連接本地編譯伺服器。請確認已啟動本地編譯器。');
                }
                throw fetchErr;
            } finally {
                clearInterval(compileHeartbeat);
            }

            const result = await response.json();

            if (!response.ok || !result.success) {
                const errMsg = result.error || '編譯失敗';
                // 顯示編譯錯誤的詳細內容
                logger('❌ 編譯失敗！');
                if (errMsg.length > 200) {
                    // 多行錯誤訊息逐行送出
                    const lines = errMsg.split('\n');
                    for (const line of lines) {
                        if (line.trim()) {
                            if (ws) {
                                injectMessage(ws, {
                                    jsonrpc: "2.0",
                                    method: "uploadStdout",
                                    params: { message: `\x1b[31m${line}\n\x1b[0m` }
                                });
                            }
                        }
                    }
                }
                throw new Error(errMsg.slice(0, 500));
            }

            // 儲存快取
            cachedArtifacts = result.artifacts;
            cachedFlashAddresses = result.flashAddresses || null;
            cachedCodeHash = codeHash;
            cachedBoardFqbn = boardFqbn;
            cachedLibraryKey = '';

            const fileCount = result.artifactCount || Object.keys(result.artifacts).length;
            logger(`✅ 編譯成功！取得 ${fileCount} 個檔案`);

            // 顯示編譯產物詳情
            if (result.stdout) {
                const stdoutLines = result.stdout.split('\n').slice(-5); // 只顯示最後幾行
                for (const line of stdoutLines) {
                    if (line.trim()) logger(`  ${line.trim()}`);
                }
            }

            logger('可以按「上傳」按鈕燒錄到開發板。');

            if (textSpan) textSpan.textContent = '✅ 編譯成功';
            setTimeout(() => { if (textSpan) textSpan.textContent = originalText; }, 3000);
            setTimeout(() => hideConsole(), 5000);

        } catch (err) {
            console.error('[Intersector] 編譯失敗:', err);
            if (textSpan) textSpan.textContent = '❌ 編譯失敗';

            // 送錯誤訊息到 GUI
            if (ws) {
                injectMessage(ws, {
                    jsonrpc: "2.0",
                    method: "uploadStdout",
                    params: { message: `\x1b[31m[WebFlasher] ❌ 編譯失敗：${err.message}\n\x1b[0m` }
                });
            } else {
                // 沒有 ws 時才用 alert
                alert(`編譯失敗：${err.message}`);
            }

            setTimeout(() => { if (textSpan) textSpan.textContent = originalText; }, 3000);
        } finally {
            isCompiling = false;
            buttonElement.style.opacity = '1';
            buttonElement.style.pointerEvents = 'auto';
        }
    }

    function notifyBleUnplug(ws) {
        injectMessage(ws, { jsonrpc: '2.0', method: 'peripheralUnplug', params: {} });
    }

    async function handleBleUpload(ws, request, logger) {
        const {id, params} = request;
        const bridge = window.tubitBleOta;
        const emit = (method, values) => injectMessage(ws, {jsonrpc:'2.0',method,params:values});
        injectMessage(ws, {jsonrpc:'2.0',id,result:null});
        if (isCompiling || isUploading) {
            emit('uploadError', {message:'請等待目前的編譯或燒錄完成。'});
            return;
        }
        isUploading = true;
        let bleUnplugged = false;
        try {
            // Let the editor mount its existing upload output panel.
            await new Promise(resolve => setTimeout(resolve,200));
            if (!bridge?.connected(ws)) {
                throw new Error('請先在 TU:bit V2 連線視窗選擇藍牙或 Wi-Fi，再按「開始連線」。');
            }
            const fqbn = getUploadBoardFqbn(params);
            if (fqbn && fqbn.split(':').slice(0,3).join(':') !== 'esp32:esp32:esp32') {
                throw new Error('請選擇 TU:bit V2 再執行 OTA。');
            }
            const requestCode = decodeUploadCode(params,logger);
            const currentCode = isCodePanelVisible() ? await getCurrentCodeFromGUI(logger) : null;
            const validation = validateCompileCode(currentCode || requestCode || '');
            if (!validation.ok) throw new Error(getCompileCodeError(validation));
            let lastPercent = -10;
            await bridge.upload(ws,validation.code,params,COMPILE_SERVER_URL,{
                log:logger,
                unplug:()=>{ bleUnplugged = true; },
                progress:({received,total,elapsed})=>{
                    const percent = Math.floor(received / total * 100);
                    if (percent < lastPercent + 10 && percent < 100) return;
                    lastPercent = percent;
                    logger(`藍牙傳輸 ${percent}% · ${received.toLocaleString('en-US')} / ${total.toLocaleString('en-US')} bytes · ${elapsed.toFixed(1)} 秒`);
                }
            });
            clearCompileCache();
            emit('uploadSuccess',{aborted:false});
        } catch (error) {
            logger(error.message);
            emit('uploadError',{message:error.message});
        } finally {
            isUploading = false;
            if (bleUnplugged) notifyBleUnplug(ws);
        }
    }

    // --- Phase 4: 改寫 handleInterceptedUpload ---
    async function handleInterceptedUpload(ws, originalRequest) {
        const { id, params } = originalRequest;
        const logger = (msg) => {
            console.log('[Intersector]', msg);
            injectMessage(ws, {
                jsonrpc: "2.0",
                method: "uploadStdout",
                params: { message: `\x1b[32m[WebFlasher] ${msg}\n\x1b[0m` }
            });
        };

        if (window.tubitBleOta?.installing()) {
            injectMessage(ws, {jsonrpc:'2.0',id,result:null});
            setTimeout(()=>injectMessage(ws, {
                jsonrpc:'2.0',method:'uploadError',params:{message:'USB 正在安裝 OTA 韌體，請等燒錄完成。'}
            }), 200);
            return;
        }
        if (ws.bleOta || (activeFakeWs !== ws && window.tubitBleOta?.selected(getCurrentBoardLabel()))) {
            return handleBleUpload(ws,originalRequest,logger);
        }
        const requestBoardFqbn = getUploadBoardFqbn(params);
        if (requestBoardFqbn) lastKnownBoardFqbn = requestBoardFqbn;
        const requestCode = decodeUploadCode(params, logger);
        const requestCodeHash = requestCode ? simpleHash(requestCode) : null;
        const requestLibraryKey = getRequestLibraryKey(params);
        const requestSerialBaud = getBoardUploadBaud(requestBoardFqbn);

        if (cachedArtifacts && (
            (requestCodeHash && cachedCodeHash !== requestCodeHash) ||
            (requestBoardFqbn && cachedBoardFqbn !== requestBoardFqbn) ||
            cachedLibraryKey !== requestLibraryKey
        )) {
            logger('偵測到程式碼、控制板或 Library context 已變更，已清除舊的編譯快取。');
            clearCompileCache();
        }

        isUploading = true;

        try {
            // --- 重大修復：SecurityError ---
            // Web Serial 的 requestPort 必須在「使用者手勢」(User Gesture) 的 call stack 裡面執行。
            // 由於之前的 fetch 是非同步的，等 fetch 回來後就失去了手勢上下文。
            // 解決方案：在開始編譯 (fetch) 之前，就先檢查並請求 Port 權限。
            if (!window.serialManager.isOpen || !window.serialManager.port) {
                logger("偵測到序列埠尚未連線，嘗試自動重連...");
                let reconnected = false;
                try {
                    reconnected = await window.serialManager.reconnect(requestSerialBaud);
                } catch (e) { /* 忽略 */ }

                if (!reconnected) {
                    logger("自動重連失敗，請求使用者選擇序列埠...");
                    await window.serialManager.requestPort();
                    await window.serialManager.open(requestSerialBaud);
                }
                logger("序列埠已就緒。");
            }

            if (isNanoFqbn(requestBoardFqbn)) {
                logger(`Nano 設定: ${requestBoardFqbn}，燒錄速度 ${requestSerialBaud} baud`);
            }

            // --- 提早回覆 JSON-RPC result，防止 GUI 因等待 >10 秒而顯示「上傳超時」---
            // 燒錄 ESP32 約需 20-30 秒，遠超過 GUI 的 JSON-RPC timeout。
            // 提前送出 result:null 讓 GUI 確認 RPC 已被接受，
            // 後續進度訊息 (uploadStdout) 與完成通知 (uploadSuccess) 仍會正常送到。
            injectMessage(ws, {
                jsonrpc: "2.0",
                id: id,
                result: null
            });

            // 等待 GUI 處理 result 並 re-render 出 console 面板後，再送 uploadStdout
            await new Promise(resolve => setTimeout(resolve, 200));

            let artifacts;
            let flashAddresses;

            // Phase 4: 優先檢查快取
            if (cachedArtifacts) {
                logger('偵測到已編譯的快取檔案，跳過編譯步驟！');
                artifacts = cachedArtifacts;
                flashAddresses = cachedFlashAddresses;
            } else {
                // 沒有快取：取得最新代碼再編譯
                // 注意：requestPort() 已在上方（User Gesture context 內）執行完畢，
                // 此處的 getCurrentCodeFromGUI() 在其之後執行，不影響 Web Serial 權限。
                let currentCode = null;
                if (isCodePanelVisible()) {
                    currentCode = await getCurrentCodeFromGUI(logger);
                }
                if (!currentCode && requestCode) {
                    currentCode = requestCode;
                    logger('程式碼區目前關閉，已直接使用積木產生的完整程式碼。');
                }

                const currentValidation = validateCompileCode(currentCode || '');
                if (!currentValidation.ok) {
                    throw new Error(getCompileCodeError(currentValidation));
                }
                currentCode = currentValidation.code;

                const boardFqbn = requestBoardFqbn || inferBoardFqbnFromGUI();
                if (!boardFqbn) {
                    throw new Error('無法判斷控制板。請先選擇與手上相同的控制板後再燒錄。');
                }

                const modeLabel = compileMode === 'local' ? '本地' : '雲端';
                logger(`正在發起${modeLabel}編譯 (${COMPILE_SERVER_URL})...`);
                logger(`⏳ 等待${modeLabel}編譯中，請稍候...（依程式複雜度，約需 30 秒至 2 分鐘）`);

                // 每 15 秒送一次提示，避免使用者誤以為當機
                let waitSecs = 15;
                const compileHeartbeat = setInterval(() => {
                    logger(`⏳ 仍在編譯中，已等待約 ${waitSecs} 秒，請繼續等候...`);
                    waitSecs += 15;
                }, 15000);

                let response;
                try {
                    // 使用從 DOM 取得的最新代碼，而非直接轉寄 GUI 傳來的 params（避免燒錄舊代碼）
                    response = await fetch(COMPILE_SERVER_URL, {
                        method: 'POST',
                        body: JSON.stringify({
                            ...params,
                            code: currentCode,
                            fqbn: boardFqbn,
                            board: boardFqbn
                        }),
                        headers: { 'Content-Type': 'application/json' }
                    });
                } finally {
                    clearInterval(compileHeartbeat);
                }

                if (!response.ok) {
                    const errData = await response.json();
                    console.error('[Intersector] Compile server error:', errData);
                    throw new Error(errData.error || '編譯伺服器錯誤');
                }

                const result = await response.json();
                if (!result.success) {
                    throw new Error(result.error || '編譯失敗');
                }
                artifacts = result.artifacts;
                flashAddresses = result.flashAddresses || null;
                cachedCodeHash = simpleHash(currentCode);
                cachedBoardFqbn = boardFqbn;
                cachedLibraryKey = requestLibraryKey;
            }

            logger('編譯完成！正在處理 Binary 檔案...');

            // 使用實際編譯用的 FQBN 判斷晶片，避免 GUI 仍送出舊 Nano FQBN。
            const effectiveBoardFqbn = resolveEffectiveBoardFqbn(
                cachedBoardFqbn || requestBoardFqbn || inferBoardFqbnFromGUI()
            );
            const typeStr = String(effectiveBoardFqbn || '').toLowerCase();

            const artifactNames = Object.keys(artifacts);
            const hasEsp32Layout = artifactNames.some(k => /boot_app0\.bin$/.test(k)) ||
                artifactNames.some(k => /partitions.*\.bin$/.test(k));
            const hasAvrHex = artifactNames.some(k => k.toLowerCase().endsWith('.hex'));
            const isEsp32Request = typeStr.includes('esp32');
            const isAvrRequest = /arduino|avr|uno|nano|mega/.test(typeStr);

            logger(`硬體判斷: ${typeStr || '(無)'}; artifacts=${artifactNames.join(', ')}`);

            if (isEsp32Request && hasEsp32Layout) {
                await flashESP32(artifacts, flashAddresses, logger);
            } else if (isAvrRequest || hasAvrHex) {
                await flashAVR(artifacts, effectiveBoardFqbn, logger);
            } else if (isEsp32Request) {
                throw new Error('偵測到 ESP32 設備資訊，但編譯產物不是 ESP32 分區格式，已停止避免誤燒。');
            } else {
                throw new Error('無法判斷設備類型；目前網頁直通燒錄支援 ESP32 與 Arduino Uno/Nano/Mega 類 STK500 燒錄。');
            }

            // 燒錄成功後清除快取（避免再次燒錄舊版）
            clearCompileCache();

            logger('燒錄流程全數完成！');

            injectMessage(ws, {
                jsonrpc: "2.0",
                method: "uploadSuccess",
                params: { aborted: false }
            });

        } catch (e) {
            console.error('[Intersector] 錯誤:', e);
            logger(`[錯誤] ${e.message}`);

            injectMessage(ws, {
                jsonrpc: "2.0",
                method: "uploadError",
                params: { message: `\x1b[31m${e.message}\x1b[0m` }
            });
        } finally {
            isUploading = false;
        }
    }

    async function flashAVR(artifacts, boardFqbn, logger) {
        if (!window.serialManager) throw new Error("SerialManager not initialized");
        if (!window.Stk500WebFlasher) throw new Error("Stk500WebFlasher not loaded");

        const hexEntry = Object.entries(artifacts).find(([name]) => {
            const lowerName = name.toLowerCase();
            return lowerName.endsWith('.hex') && !lowerName.endsWith('.with_bootloader.hex');
        });
        if (!hexEntry) {
            throw new Error("Arduino/AVR 燒錄需要不含 Bootloader 的 .hex 檔案；目前編譯結果未提供可安全燒錄的檔案。");
        }

        const [name, base64] = hexEntry;
        const uploadBaud = getAvrUploadBaud(boardFqbn);
        logger(`[STK500] 使用 AVR Hex: ${name}`);
        logger(`[STK500] FQBN: ${boardFqbn || '(未知)'}；Upload baud: ${uploadBaud}`);

        if (!window.serialManager.isOpen || !window.serialManager.port) {
            logger("[STK500] 序列埠尚未開啟，嘗試自動重連...");
            let ok = false;
            try { ok = await window.serialManager.reconnect(uploadBaud); } catch (e) { /* ignore */ }
            if (!ok) {
                logger("[STK500] 自動重連失敗，請求使用者選擇序列埠...");
                await window.serialManager.requestPort();
                await window.serialManager.open(uploadBaud);
            }
        } else if (window.serialManager._lastBaudRate !== uploadBaud) {
            logger(`[STK500] 重新以 ${uploadBaud} baud 開啟序列埠...`);
            await window.serialManager.close(true);
            await window.serialManager.open(uploadBaud);
        }

        const binary = atob(base64);
        const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
        const hexText = new TextDecoder('utf-8').decode(bytes);
        const flasher = new window.Stk500WebFlasher(window.serialManager, logger);
        try {
            await flasher.flashHexContent(hexText);
        } finally {
            // 舊版 Nano 的 Bootloader 使用 57600 baud，主站序列監控則以
            // 115200 baud 連線。燒錄結束後恢復監控速度，避免 Serial Output 亂碼。
            const monitorBaud = 115200;
            if (window.serialManager.port && window.serialManager._lastBaudRate !== monitorBaud) {
                try {
                    logger(`[STK500] 燒錄流程結束，恢復 Serial Monitor ${monitorBaud} baud...`);
                    await window.serialManager.close(true);
                    await window.serialManager.open(monitorBaud);
                } catch (restoreError) {
                    logger(`[STK500] 警告：無法恢復 Serial Monitor ${monitorBaud} baud：${restoreError.message}`);
                }
            }
        }
    }

    async function flashESP32(artifacts, flashAddresses, logger) {
        if (!window.serialManager) throw new Error("SerialManager not initialized");
        if (!window.serialManager.isOpen || !window.serialManager.port) {
            logger("序列埠尚未開啟，嘗試自動重連...");
            let ok = false;
            try { ok = await window.serialManager.reconnect(460800); } catch (e) { /* 忽略 */ }
            if (!ok) {
                logger("自動重連失敗，請求使用者選擇序列埠...");
                await window.serialManager.requestPort();
                await window.serialManager.open(460800);
            }
        }

        const flasher = new window.Esp32WebFlasher(window.serialManager, logger);
        const fileArray = [];

        for (const [name, base64] of Object.entries(artifacts)) {
            const bn = name.includes('/') ? name.split('/').pop() : name;
            if (!bn.endsWith('.bin')) continue;  // 跳過 .hex / .elf

            let address;
            const hasServerMap = flashAddresses && Object.keys(flashAddresses).length > 0;
            if (hasServerMap) {
                // Server 有提供明確映射：只燒 server 清單內的檔案，其餘全部跳過
                // （避免 merged.bin 等合併映像被誤燒到錯誤地址）
                if (flashAddresses[name] === undefined) {
                    logger(`  跳過 ${name}（不在 server 燒錄清單中）`);
                    continue;
                }
                address = flashAddresses[name];
            } else {
                // 向下兼容 fallback：舊版 server 未回傳 flashAddresses 時依檔名推斷
                if (bn.includes('merged')) { logger(`  跳過 ${name}（merged binary）`); continue; }
                if (bn.includes('bootloader'))      address = 0x1000;
                else if (bn === 'boot_app0.bin')    address = 0xe000;
                else if (bn.includes('partitions')) address = 0x8000;
                else                                address = 0x10000;
                logger(`[警告] Server 未提供地址，使用檔名推斷: ${name} → 0x${address.toString(16)}`);
            }

            const data = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
            fileArray.push({ data, address });
            logger(`  ${name} → 0x${address.toString(16).toUpperCase()} (${data.length} bytes)`);
        }

        if (fileArray.length === 0) throw new Error("編譯結果中找不到任何可燒錄的 .bin 檔案");
        logger(`準備燒錄 ${fileArray.length} 個分區...`);
        await flasher.flashData(fileArray);
    }

    console.log('[Intersector] LinkIntersector 已載入並掛載 HookedWebSocket');
})();
