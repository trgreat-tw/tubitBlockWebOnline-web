/**
 * TubitBlock Online Compiler Server
 *
 * 接收前端 POST 的 Arduino 原始碼，呼叫 arduino-cli 進行編譯，
 * 將產生的 .bin / .hex 檔案以 Base64 回傳給前端。
 */

const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const { exec, execFile, execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { promisify } = require('node:util');
const { OtaCompileCache, sourceProfile } = require('./ota-compile-cache');

const SKETCH_FILE_EXT_RE = /\.(ino|cpp|c|h|hpp|cc|cxx|S)$/i;
const EXTENSIONS_ROOT = process.env.TUBITBLOCK_EXTENSIONS_ROOT
    || (fs.existsSync('/opt/tubitblock/extensions') ? '/opt/tubitblock/extensions' : path.resolve(__dirname, '../../../web/external-resources/extensions'));
const USER_LIB_DIR = process.env.TUBITBLOCK_USER_LIBRARIES || [
    '/opt/tubitblock/user-libraries',
    path.join(__dirname, 'user_libraries'),
    path.join(EXTENSIONS_ROOT, 'user_libraries')
].find(dir => fs.existsSync(dir) && fs.statSync(dir).isDirectory()) || '/opt/tubitblock/user-libraries';
const CUSTOM_LIB_DIR = path.join(__dirname, 'custom_libraries');
// Only server-managed extension folders may be selected by source headers.
const HEADER_EXTENSION_LIBRARIES = new Map([
    ['TuMTC_V3.h', 'TUBITV2_MTC/lib/'],
    ['Openblock_chineseTTS.h', 'chineseTTS/lib/'],
    ['Openblock_nrf.h', 'nrf24l01/lib/'],
    ['openblock_tcs3200.h', 'tcs3200/lib/'],
    ['TYC_8Motor.h', 'tyc8motors/lib/'],
    ['TubitESPNow.h', 'espnow/lib/'],
    ['TuIRAlign.h', 'TUBITV2_TuIRAlign/lib/']
]);
const ALLOWED_BOARD_FQBNS = new Set([
    'esp32:esp32:esp32',
    'esp32:esp32:esp32c3',
    'arduino:avr:uno',
    'arduino:avr:nano',
    'arduino:avr:mega'
]);

function sanitizeSketchPath(name) {
    return String(name || '')
        .replace(/\\/g, '/')
        .split('/')
        .map(part => part.trim().replace(/[\x00-\x1f\x7f\\:*?"<>|]/g, '_'))
        .filter(part => part && part !== '.' && part !== '..')
        .join('/');
}

function normalizeSourceFiles(input) {
    if (!Array.isArray(input)) return [];
    const files = [];
    const names = new Set();
    for (const item of input) {
        if (!item || typeof item.code !== 'string') continue;
        const name = sanitizeSketchPath(item.name || '');
        if (!name || !SKETCH_FILE_EXT_RE.test(name)) continue;
        if (names.has(name)) throw new Error(`重複的專案檔名: ${name}`);
        names.add(name);
        files.push({ name, code: item.code.replace(/\u00A0/g, ' ') });
        if (files.length > 80) throw new Error('專案超過 80 個原始碼檔案，請只開啟需要編譯的專案或範例。');
    }
    return files;
}

function writeSourceFiles(sketchDir, files, entryFile, writeFile = fs.writeFileSync) {
    const isIno = file => file.name.toLowerCase().endsWith('.ino');
    const primaryIno = files.find(file => isIno(file) && file.name === sanitizeSketchPath(entryFile))
        || files.find(isIno);
    const entryDir = primaryIno ? path.posix.dirname(primaryIno.name) : '.';
    // Arduino only recursively compiles src/. Preserve uploaded relative paths
    // there, rather than silently ignoring drivers/, lib/ or nested .cpp files.
    const selected = files.filter(file => !isIno(file) || file === primaryIno
        || path.posix.dirname(file.name) === entryDir);
    const outputNames = new Map(selected.map((file, index) => [file.name,
        file === primaryIno ? 'sketch.ino' : isIno(file)
            ? `part_${String(index).padStart(3, '0')}_${path.posix.basename(file.name)}`
            : `src/tubitblock_project/${file.name}`]));
    const headers = selected.filter(file => /\.(h|hpp)$/i.test(file.name));
    const byPath = new Map(headers.map(file => [file.name, file]));

    const rewriteIncludes = file => file.code.replace(
        /^(\s*#\s*include\s*)[<"]([^>"\r\n]+)[>"]/gm,
        (original, prefix, rawReference) => {
            const reference = rawReference.replace(/\\/g, '/');
            const adjacent = path.posix.normalize(path.posix.join(path.posix.dirname(file.name), reference));
            let header = byPath.get(adjacent) || byPath.get(reference);
            if (!header) {
                const matches = headers.filter(item => item.name.endsWith('/' + reference)
                    || item.name === reference);
                if (matches.length > 1) {
                    throw new Error(`專案標頭名稱不明確: ${rawReference}；請使用相對路徑指定 ${matches.map(item => item.name).join(' 或 ')}。`);
                }
                header = matches[0];
            }
            if (!header) return original; // Core/NAS library: leave dependency discovery intact.
            const relative = path.posix.relative(path.posix.dirname(outputNames.get(file.name)), outputNames.get(header.name));
            // Fully qualify only uploaded project headers. This avoids adding
            // request-specific compiler flags that invalidate the core cache.
            return `${prefix}"${relative}"`;
        });

    for (const file of selected) {
        const outputName = outputNames.get(file.name);
        const dest = path.resolve(sketchDir, outputName);
        const rel = path.relative(sketchDir, dest);
        if (rel.startsWith('..') || path.isAbsolute(rel)) {
            throw new Error(`不安全的檔案路徑: ${outputName}`);
        }
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        writeFile(dest, rewriteIncludes(file), 'utf8');
    }
    if (!primaryIno) {
        const combined = selected.map(file => file.code).join('\n');
        const setup = /void\s+setup\s*\(/.test(combined) ? '' : 'void setup() {}\n';
        const loop = /void\s+loop\s*\(/.test(combined) ? '' : 'void loop() {}\n';
        fs.writeFileSync(path.join(sketchDir, 'sketch.ino'), setup + loop, 'utf8');
    }
    return {
        entryFile: primaryIno ? primaryIno.name : null,
        compiledSourceFiles: selected.filter(file => /\.(ino|cpp|c|cc|cxx|S)$/i.test(file.name)).map(file => file.name),
        ignoredInoFiles: files.filter(file => isIno(file) && !selected.includes(file)).map(file => file.name)
    };
}

function getBaseFqbn(fqbn) {
    return String(fqbn || '').split(':').slice(0, 3).join(':');
}

function validateBoardFqbn(fqbn) {
    if (typeof fqbn !== 'string' || fqbn.length > 1024 || !/^[A-Za-z0-9_.:+,=-]+$/.test(fqbn)) {
        return false;
    }
    return ALLOWED_BOARD_FQBNS.has(getBaseFqbn(fqbn));
}

function collectLibraryReferences(value, refs) {
    if (!value) return;
    if (typeof value === 'string') {
        refs.push(value);
        return;
    }
    if (Array.isArray(value)) {
        value.forEach(item => collectLibraryReferences(item, refs));
        return;
    }
    if (typeof value === 'object') {
        Object.values(value).forEach(item => collectLibraryReferences(item, refs));
    }
}

function resolveExtensionLibrary(reference) {
    let normalized = String(reference || '').replace(/\\/g, '/').trim();
    const marker = '/extensions/';
    const markerIndex = normalized.toLowerCase().lastIndexOf(marker);
    if (markerIndex >= 0) normalized = normalized.slice(markerIndex + marker.length);
    normalized = normalized.replace(/^\.?\/?extensions\//i, '').replace(/^\/+/, '');

    const match = normalized.match(/^([A-Za-z0-9_.() -]+)\/lib\/?$/);
    if (!match) return null;

    const candidate = path.resolve(EXTENSIONS_ROOT, match[1], 'lib');
    const relative = path.relative(path.resolve(EXTENSIONS_ROOT), candidate);
    if (relative.startsWith('..') || path.isAbsolute(relative) || !fs.existsSync(candidate)) return null;
    return candidate;
}

function getLibraryDirectories(body, sourceCode = '') {
    const dirs = [];
    if (fs.existsSync(USER_LIB_DIR)) dirs.push(USER_LIB_DIR);
    if (fs.existsSync(CUSTOM_LIB_DIR)) dirs.push(CUSTOM_LIB_DIR);

    const refs = [];
    collectLibraryReferences(body && body.config && body.config.library, refs);
    collectLibraryReferences(body && body.extensionLibraries, refs);
    // Older browser tabs and code-editor uploads may omit extension metadata.
    // Resolve known headers even when config.library/extensionLibraries is
    // absent. This also keeps MTC V3 separate from the bundled legacy 2.x.
    for (const include of sourceCode.matchAll(/^\s*#\s*include\s*[<"]([^>"\r\n]+)[>"]/gm)) {
        const reference = HEADER_EXTENSION_LIBRARIES.get(include[1]);
        if (reference) refs.push(reference);
    }
    for (const reference of refs) {
        const resolved = resolveExtensionLibrary(reference);
        if (resolved) dirs.push(resolved);
        else console.warn(`[Compile] Ignored unmanaged library path: ${String(reference).slice(0, 160)}`);
    }

    // All administrator-managed NAS extension LIB collections are available,
    // including extensions absent from the registry. Explicit selections above
    // retain priority over duplicate copies in the automatic catalogue.
    if (fs.existsSync(EXTENSIONS_ROOT)) {
        const realRoot = fs.realpathSync(EXTENSIONS_ROOT);
        for (const entry of fs.readdirSync(EXTENSIONS_ROOT, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
            if (!entry.isDirectory() || entry.name.startsWith('.') || entry.name === '@eaDir') continue;
            const candidate = path.join(EXTENSIONS_ROOT, entry.name, 'lib');
            if (!fs.existsSync(candidate) || !fs.statSync(candidate).isDirectory()) continue;
            const relative = path.relative(realRoot, fs.realpathSync(candidate));
            if (!relative.startsWith('..') && !path.isAbsolute(relative)) dirs.push(candidate);
        }
    }

    return [...new Set(dirs.map(dir => path.resolve(dir)))];
}

function buildLibraryArgs(directories) {
    return directories.flatMap(dir => ['--libraries', dir]);
}

/**
 * 動態定位 boot_app0.bin 的路徑。
 * 此檔案不在 arduino-cli 的 build 輸出目錄，而在 ESP32 core 的 tools/partitions/ 下。
 * 版本目錄自動排序取最新版，未來升級 core 版本時不需修改此函式。
 * @returns {string|null}
 */
function findBootApp0() {
    // arduino-cli 資料目錄因作業系統而異：
    //   macOS  → ~/Library/Arduino15
    //   Linux  → ~/.arduino15
    //   Windows→ %APPDATA%/Arduino15
    const candidates = [
        path.join(os.homedir(), 'Library', 'Arduino15'),   // macOS
        path.join(os.homedir(), '.arduino15'),              // Linux / Docker
        path.join(process.env.APPDATA || '', 'Arduino15'), // Windows
    ];
    let espHwBase = null;
    for (const base of candidates) {
        const p = path.join(base, 'packages', 'esp32', 'hardware', 'esp32');
        if (fs.existsSync(p)) { espHwBase = p; break; }
    }
    if (!espHwBase) return null;
    let versions;
    try {
        versions = fs.readdirSync(espHwBase).filter(n => fs.statSync(path.join(espHwBase, n)).isDirectory());
    } catch (e) { return null; }
    if (!versions.length) return null;
    versions.sort((a, b) => {
        const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
        for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
            const d = (pb[i] || 0) - (pa[i] || 0);
            if (d) return d;
        }
        return 0;
    });
    for (const ver of versions) {
        const p = path.join(espHwBase, ver, 'tools', 'partitions', 'boot_app0.bin');
        if (fs.existsSync(p)) {
            console.log(`[Compile] Found boot_app0.bin: ${p} (core v${ver})`);
            return p;
        }
    }
    console.warn('[Compile] boot_app0.bin not found in any installed ESP32 core version');
    return null;
}

/**
 * 遞迴收集 buildDir 中的 .bin/.hex 檔案（排除 merged.bin 和 .elf，避免回應過大）。
 * 防禦性地處理子目錄，避免未來 core 版本更新造成 artifact 遺漏。
 * @param {string} dir
 * @param {Object} artifacts  結果物件 { key: base64 }
 * @param {string} relPrefix  遞迴用相對路徑前綴
 */
function collectArtifactsRecursive(dir, artifacts, relPrefix = '') {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir)) {
        const full = path.join(dir, entry);
        const stat = fs.statSync(full);
        if (stat.isDirectory()) {
            collectArtifactsRecursive(full, artifacts, relPrefix ? `${relPrefix}/${entry}` : entry);
        } else if (entry.endsWith('.bin') || entry.endsWith('.hex')) {
            // 排除 merged.bin（全分區合併映像，4MB+）和 .elf（偵錯用，11MB+），不需要燒錄且會讓 JSON 回應過大
            if (entry.includes('merged') || entry.endsWith('.elf')) continue;
            const key = relPrefix ? `${relPrefix}/${entry}` : entry;
            artifacts[key] = fs.readFileSync(full).toString('base64');
            console.log(`[Compile]   artifact: ${key} (${stat.size} bytes)`);
        }
    }
}

const app = express();
const PORT = process.env.PORT || 3000;

// arduino-cli 路徑，Docker 環境中安裝在 /usr/local/bin
const ARDUINO_CLI = process.env.ARDUINO_CLI_PATH || 'arduino-cli';
const otaCache = new OtaCompileCache(path.join(os.tmpdir(),
    'tubitblock-ota-compile-' + (process.env.PORT || '3000').replace(/[^0-9]/g, '')));

function buildCliArgs(board, dirs, buildDir, sketchDir) {
    const cacheDir = fs.existsSync('/arduino-cache') ? '/arduino-cache'
        : path.join(os.tmpdir(), 'arduino-build-cache');
    return ['compile', '--fqbn', board, ...buildLibraryArgs(dirs),
        '--build-cache-path', cacheDir, '--build-path', buildDir, sketchDir];
}

async function warmOtaProfiles() {
    if (process.platform === 'win32') return;
    const compile = promisify(execFile);
    for (const request of require('./ota-warmup.json')) {
        const transport=sourceProfile(request.fqbn,request.files);
        if (!transport) continue;
        let seed;
        await acquireCompileSlot();
        try {
            const dirs = getLibraryDirectories(request);
            const profile = otaCache.profile(request.fqbn, dirs, transport);
            seed = otaCache.createSeed(profile);
            writeSourceFiles(seed.sketchDir, request.files, request.entryFile);
            const args = buildCliArgs(request.fqbn, dirs, seed.buildDir, seed.sketchDir);
            await compile(ARDUINO_CLI, args, {timeout:300000,maxBuffer:10*1024*1024});
            otaCache.seeds.set(profile, seed);
            console.log('[OTA cache] board ready:', transport, request.fqbn);
        } catch(error) {
            if (seed) fs.rmSync(seed.temp,{recursive:true,force:true});
            console.warn('[OTA cache] warmup failed:',error.message);
        } finally {
            releaseCompileSlot();
        }
    }
}

// --- BLE Seed Build (暖機) 設定 ---
// Docker image build 時會預先編譯一次完整的 BLE sketch，把 build 產物保存在 /arduino-ble-seed。
// 如果該目錄存在，每次編譯前先 cp 到本次的 buildDir，arduino-cli 就只需重新編譯 sketch.ino，
// 其餘大型 library 的 .o 直接重用，速度從 ~90s 降到 ~15s。
const BLE_SEED_DIR = '/arduino-ble-seed';
let bleSeedAvailable = fs.existsSync(BLE_SEED_DIR) &&
    fs.readdirSync(BLE_SEED_DIR).length > 0;
if (bleSeedAvailable) {
    console.log(`[Boot] ✅ BLE seed build 已偵測到: ${BLE_SEED_DIR}`);
} else {
    console.log(`[Boot] ⚠️ BLE seed build 不存在 (${BLE_SEED_DIR})，首次 BLE 編譯將較慢`);
}

// --- 並發控制 Semaphore ---
// 60GB RAM，BLE 編譯峰值約 1.5GB，留 8GB 給 OS → 上限 28 個同時編譯
const MAX_CONCURRENT_COMPILES = 28;
let activeCompiles = 0;
const compileQueue = [];

function acquireCompileSlot() {
    return new Promise(resolve => {
        if (activeCompiles < MAX_CONCURRENT_COMPILES) {
            activeCompiles++;
            resolve();
        } else {
            compileQueue.push(resolve);
        }
    });
}

function releaseCompileSlot() {
    if (compileQueue.length > 0) {
        compileQueue.shift()();
    } else {
        activeCompiles--;
    }
}

// --- 靜態產物快取 ---
// bootloader、partitions、boot_app0.bin 在 FQBN 不變的情況下每次都一樣，
// 不需要每次編譯後重新收集。在首次成功編譯後快取起來。
const staticArtifactCaches = new Map(); // base FQBN -> { artifacts, flashAddresses }

/**
 * 從 seed build 或首次成功 build 中提取不會變的靜態產物（bootloader, partitions, boot_app0）。
 * @param {string} buildDir 編譯輸出目錄
 * @returns {{artifacts: Object, flashAddresses: Object} | null}
 */
function getEsp32BootloaderAddress(boardFqbn) {
    const base = getBaseFqbn(boardFqbn);
    return (base === 'esp32:esp32:esp32c3' || base === 'esp32:esp32:esp32s3') ? 0x0 : 0x1000;
}

function extractStaticArtifacts(buildDir, boardFqbn = 'esp32:esp32:esp32') {
    const staticFiles = {};
    const staticAddresses = {};
    const bootloaderAddress = getEsp32BootloaderAddress(boardFqbn);

    if (!fs.existsSync(buildDir)) return null;

    // 遞迴搜尋 buildDir 中的靜態檔案
    function scan(dir, prefix) {
        if (!fs.existsSync(dir)) return;
        for (const entry of fs.readdirSync(dir)) {
            const full = path.join(dir, entry);
            const stat = fs.statSync(full);
            if (stat.isDirectory()) {
                scan(full, prefix ? `${prefix}/${entry}` : entry);
            } else if (entry.endsWith('.bin')) {
                const key = prefix ? `${prefix}/${entry}` : entry;
                if (entry.includes('bootloader')) {
                    staticFiles[key] = fs.readFileSync(full).toString('base64');
                    staticAddresses[key] = bootloaderAddress;
                    console.log(`[Cache] 快取靜態產物: ${key} (${stat.size} bytes) → 0x${bootloaderAddress.toString(16)}`);
                } else if (entry.includes('partitions')) {
                    staticFiles[key] = fs.readFileSync(full).toString('base64');
                    staticAddresses[key] = 0x8000;
                    console.log(`[Cache] 快取靜態產物: ${key} (${stat.size} bytes) → 0x8000`);
                }
            }
        }
    }
    scan(buildDir, '');

    // boot_app0.bin（不在 build 目錄中，從 ESP32 core 讀取）
    const bootApp0Path = findBootApp0();
    if (bootApp0Path) {
        staticFiles['boot_app0.bin'] = fs.readFileSync(bootApp0Path).toString('base64');
        staticAddresses['boot_app0.bin'] = 0xe000;
        console.log(`[Cache] 快取靜態產物: boot_app0.bin (${fs.statSync(bootApp0Path).size} bytes) → 0xe000`);
    }

    if (Object.keys(staticFiles).length > 0) {
        return { artifacts: staticFiles, flashAddresses: staticAddresses };
    }
    return null;
}

// 嘗試從 seed build 中預先提取靜態產物
if (bleSeedAvailable) {
    const seedCache = extractStaticArtifacts(BLE_SEED_DIR, 'esp32:esp32:esp32');
    if (seedCache) {
        staticArtifactCaches.set('esp32:esp32:esp32', seedCache);
        console.log(`[Boot] ✅ 已從 seed build 預先快取 ${Object.keys(seedCache.artifacts).length} 個靜態產物`);
    }
}

/**
 * 將 seed build 目錄複製到目標 buildDir，實現增量編譯。
 * 使用系統 cp 指令以獲得最佳效能（避免 Node.js 逐檔複製的開銷）。
 * @param {string} targetBuildDir 目標 build 目錄
 * @returns {boolean} 是否成功複製
 */
async function copySeedBuild(targetBuildDir, sketchDir) {
    if (!bleSeedAvailable) return false;
    const execAsync = (cmd) => new Promise((resolve, reject) => {
        exec(cmd, { stdio: 'ignore' }, (err) => err ? reject(err) : resolve());
    });
    try {
        const start = Date.now();
        if (process.platform === 'win32') {
            await execAsync(`xcopy /E /I /Q /Y "${BLE_SEED_DIR}" "${targetBuildDir}"`);
        } else {
            // cp -a 保留 timestamp（讓 arduino-cli 的增量編譯判斷生效）
            await execAsync(`cp -a "${BLE_SEED_DIR}/." "${targetBuildDir}/"`);
        }
        const elapsed = Date.now() - start;

        // 修補 build.options.json：把 sketchLocation 換成本次的 sketch 路徑。
        // 重要：只修改 sketchLocation，其他欄位（如 otherLibrariesFolders）
        // 必須與 student compile 完全一致，否則 arduino-cli 會認為設定已變更而重編所有 .o。
        // 這也是為何 Dockerfile 暖機指令不能加 --libraries 旗標：
        // 加了之後 build.options.json 會多一個 libraries 欄位，與 student compile 不符。
        const buildOptionsPath = path.join(targetBuildDir, 'build.options.json');
        if (fs.existsSync(buildOptionsPath) && sketchDir) {
            try {
                const opts = JSON.parse(fs.readFileSync(buildOptionsPath, 'utf8'));
                opts.sketchLocation = sketchDir;
                fs.writeFileSync(buildOptionsPath, JSON.stringify(opts, null, '  '), 'utf8');
                console.log(`[Compile] ✅ build.options.json sketchLocation 已修補`);
            } catch (patchErr) {
                console.warn(`[Compile] ⚠️ 無法更新 build.options.json: ${patchErr.message}`);
            }
        }

        // 修補所有 .d 依賴檔案：把 seed 的舊路徑換成新的 buildDir 路徑。
        // .d 檔案格式：第一行是 "<target-path>/<file>.o: ..."
        // arduino-cli 用 target-path 來驗證 .o 是否屬於當前 build，
        // 若路徑不符就判定快取無效並強制全部重編。
        try {
            await execAsync(
                `find "${targetBuildDir}" -name "*.d" | xargs sed -i "s|${BLE_SEED_DIR}/|${targetBuildDir}/|g"`
            );
        } catch (sedErr) {
            console.warn(`[Compile] ⚠️ 修補 .d 檔案失敗（不影響功能，但增量編譯可能失效）: ${sedErr.message}`);
        }

        console.log(`[Compile] ✅ Seed build 已複製並修補 .d 路徑 (${elapsed}ms)`);
        return true;
    } catch (e) {
        console.warn(`[Compile] ⚠️ 複製 seed build 失敗: ${e.message}`);
        return false;
    }
}

// --- Middleware ---
app.use(cors());
app.use(express.json({ limit: '5mb' }));

// --- Health Check with diagnostics ---
app.get('/', async (req, res) => {
    const cliVersion = await new Promise(resolve => {
        exec(`${ARDUINO_CLI} version 2>&1`, (err, stdout) => {
            resolve(err ? `ERROR: ${err.message}` : stdout.trim());
        });
    });
    const boards = await new Promise(resolve => {
        exec(`${ARDUINO_CLI} core list 2>&1`, (err, stdout) => {
            resolve(err ? `ERROR: ${err.message}` : stdout.trim());
        });
    });
    res.json({
        service: 'tubitblock-compiler-server',
        status: 'running',
        version: '1.4.0',
        arduino_cli: cliVersion,
        installed_cores: boards,
        user_libraries: { path: USER_LIB_DIR, available: fs.existsSync(USER_LIB_DIR) },
        library_collection_count: getLibraryDirectories({}).length,
        concurrency: {
            active: activeCompiles,
            queued: compileQueue.length,
            max: MAX_CONCURRENT_COMPILES
        }
    });
});

// --- 編譯 API ---
app.post('/compile', async (req, res) => {
    const { code, board, fqbn } = req.body;
    let sourceFiles;
    try { sourceFiles = normalizeSourceFiles(req.body.files); }
    catch (error) { return res.status(400).json({ success: false, error: error.message }); }

    let sourceCode = code;
    let boardFqbn = fqbn || board;

    // 相容 LinkIntersector 的 params 格式 (message+config+encoding)
    if (!sourceCode && req.body.message) {
        const encoding = req.body.encoding || 'utf8';
        sourceCode = Buffer.from(req.body.message, encoding).toString();
    }
    if (!sourceCode && sourceFiles.length) {
        sourceCode = sourceFiles.map(file => `// ===== ${file.name} =====\n${file.code}`).join('\n\n');
    }
    
    // 從平台物件 {darwin:..., linux:..., win32:...} 中選出當前平台的 FQBN
    function extractFqbn(val) {
        if (!val) return null;
        if (typeof val === 'string') return val;
        // 優先用當前平台的 key，其次 linux，最後任意字串值
        const platform = process.platform; // 'win32' | 'darwin' | 'linux'
        if (val[platform] && typeof val[platform] === 'string') return val[platform];
        if (val['linux']  && typeof val['linux']  === 'string') return val['linux'];
        return Object.values(val).find(v => typeof v === 'string') || null;
    }

    if (boardFqbn && typeof boardFqbn !== 'string') {
        boardFqbn = extractFqbn(boardFqbn);
    }

    if (!boardFqbn && req.body.config && req.body.config.fqbn) {
        const configFqbn = req.body.config.fqbn;
        console.log(`[Compile] config.fqbn from object:`, JSON.stringify(configFqbn));
        boardFqbn = extractFqbn(configFqbn);
        console.log(`[Compile] Extracted boardFqbn from object: ${boardFqbn}`);
    }
    
    // 確保最終是字串並去除空白
    if (typeof boardFqbn === 'string') {
        boardFqbn = boardFqbn.trim();
    }

    // Windows arduino-cli 不接受 UploadSpeed=460800，強制替換為 921600
    if (process.platform === 'win32' && typeof boardFqbn === 'string') {
        boardFqbn = boardFqbn.replace(/UploadSpeed=460800/g, 'UploadSpeed=921600');
    }

    if (!sourceCode && !sourceFiles.length) {
        return res.status(400).json({ success: false, error: '缺少必要參數: code 或 files (原始碼)' });
    }
    if (!boardFqbn) {
        return res.status(400).json({ success: false, error: '缺少必要參數: board 或 fqbn (硬體版型)' });
    }
    if (!validateBoardFqbn(boardFqbn)) {
        return res.status(400).json({
            success: false,
            error: `不支援或不安全的控制板 FQBN: ${String(boardFqbn).slice(0, 160)}`
        });
    }

    const queuedAt = Date.now();
    let otaLease = null;
    let libraryDirs;
    try {
        libraryDirs = getLibraryDirectories(req.body, sourceCode);
        otaLease = await otaCache.acquire(req.body, boardFqbn, sourceFiles, libraryDirs);
    } catch(error) {
        console.warn('[OTA cache] using a temporary build:',error.message);
    }
    // Wait for another request from this project before taking a compiler slot.
    await acquireCompileSlot();
    const waitMs = Date.now() - queuedAt;
    if (waitMs > 500) console.log(`[Compile] 排隊等待 ${waitMs}ms（目前並發：${activeCompiles}/${MAX_CONCURRENT_COMPILES}）`);

    const buildId = uuidv4();
    // Windows：os.tmpdir() 可能含中文路徑（如 C:\Users\教師\...），
    // 導致 esp32 core 3.1.x 的 Rust toolchain wrapper 以 ANSI API 解析時 panic（Error code 123）。
    // 固定使用 ASCII 路徑 C:\TubitBlock\build\ 完全繞過此問題。
    const buildRoot = process.platform === 'win32'
        ? 'C:\\TubitBlock\\build'
        : path.join(os.tmpdir(), 'tubitblock-compile');
    const tmpDir = otaLease?.temp || path.join(buildRoot, buildId);
    const sketchDir = path.join(tmpDir, 'sketch');
    const buildDir = path.join(tmpDir, 'build');

    console.log(`[Compile] Build ${buildId} started for board: ${boardFqbn}`);
    console.log(`[Compile] Code length: ${sourceCode.length} chars`);
    if (sourceFiles.length) {
        console.log(`[Compile] Source files: ${sourceFiles.map(file => file.name).join(', ')}`);
    }
    console.log(`[Compile] Code preview: ${sourceCode.slice(0, 300).replace(/\n/g, '\\n')}`);

    let successfulBuild = false;
    try {
        fs.mkdirSync(sketchDir, { recursive: true });
        fs.mkdirSync(buildDir, { recursive: true });

        // === 暖機加速：複製 seed build 到本次的 buildDir ===
        // 如果有 BLE seed build，先將預編譯好的 .o 檔案複製過來，
        // 讓 arduino-cli 進行增量編譯（只重編 sketch.ino，跳過已編譯的 library）
        const baseFqbn = getBaseFqbn(boardFqbn);
        const isEsp32 = baseFqbn.startsWith('esp32:');
        let seedUsed = false;
        let otaCacheMode = otaLease?.ready ? 'project' : 'cold';
        if (otaLease) {
            if (!otaLease.ready && await otaCache.copySeed(otaLease)) otaCacheMode = 'board';
        } else if (baseFqbn === 'esp32:esp32:esp32') {
            seedUsed = await copySeedBuild(buildDir, sketchDir);
        }

        let projectLayout = null;
        if (sourceFiles.length) {
            projectLayout = writeSourceFiles(sketchDir, sourceFiles, req.body.entryFile, otaLease?.writeSource);
        } else {
            // TubitBlock 產生的程式碼有時會把 #include 放在 setup()/loop() 之後，
            // 這在 C++ 中是非法的。將所有 #include 行提到最頂端。
            {
                const lines = sourceCode.split('\n');
                const includes = lines.filter(l => /^\s*#include\s/.test(l));
                const rest     = lines.filter(l => !/^\s*#include\s/.test(l));
                if (includes.length > 0) {
                    sourceCode = includes.join('\n') + '\n' + rest.join('\n');
                    console.log(`[Compile] Hoisted ${includes.length} #include(s) to top`);
                }
            }

            if (!/void\s+setup\s*\(\s*\)/.test(sourceCode)) {
                sourceCode += '\nvoid setup() {\n}\n';
                console.log(`[Compile] Injected missing void setup()`);
            }
            if (!/void\s+loop\s*\(\s*\)/.test(sourceCode)) {
                sourceCode += '\nvoid loop() {\n}\n';
                console.log(`[Compile] Injected missing void loop()`);
            }

            // 補全缺少的結尾大括號（TubitBlock 有時會少產生一個 }）
            {
                const opens  = (sourceCode.match(/\{/g) || []).length;
                const closes = (sourceCode.match(/\}/g) || []).length;
                const diff = opens - closes;
                if (diff > 0) {
                    sourceCode += '\n' + '}'.repeat(diff);
                    console.log(`[Compile] Appended ${diff} missing closing brace(s)`);
                }
            }

            const sketchFile = path.join(sketchDir, 'sketch.ino');
            fs.writeFileSync(sketchFile, sourceCode, 'utf8');
        }

        // 僅載入伺服器管理的函式庫路徑，並以 execFile 避免公開參數進入 shell。
        libraryDirs ??= getLibraryDirectories(req.body, sourceCode);
        if (libraryDirs.length) console.log(`[Compile] 自動載入函式庫路徑: ${libraryDirs.join(', ')}`);
        const compileArgs = buildCliArgs(boardFqbn, libraryDirs, buildDir, sketchDir);

        console.log(`[Compile] Running: ${ARDUINO_CLI} ${compileArgs.map(arg => JSON.stringify(arg)).join(' ')}`);
        const compileStart = Date.now();

        const result = await new Promise((resolve, reject) => {
            execFile(ARDUINO_CLI, compileArgs, {
                timeout: 300000,  // BLE 首次編譯約需 2 分鐘，設 5 分鐘留足餘量
                maxBuffer: 10 * 1024 * 1024
            }, (error, stdout, stderr) => {
                const output = [stdout, stderr].filter(Boolean).join('\n');
                if (error) {
                    reject({ exitCode: error.code, output, message: error.message });
                } else {
                    resolve({ output });
                }
            });
        });

        const compileElapsed = Date.now() - compileStart;
        console.log(`[Compile] Build ${buildId} succeeded in ${compileElapsed}ms${seedUsed ? ' (seed-accelerated)' : ''}`);
        console.log('[Compile] output:', result.output.slice(0, 500));

        // 遞迴收集編譯產物 (.bin, .hex, .elf)
        const artifacts = {};
        collectArtifactsRecursive(buildDir, artifacts);

        if (Object.keys(artifacts).length === 0) {
            throw {
                output: `${result.output}\n⚠️ 編譯成功但找不到任何 .bin/.hex 產物，請確認 board FQBN 正確。`
            };
        }

        // 建構 flashAddresses：server 端明確指定每個 artifact 的 flash 燒錄地址
        const flashAddresses = {};
        const isEsp32Board = baseFqbn.startsWith('esp32:');

        if (isEsp32Board) {
            // === 靜態產物快取策略 ===
            // bootloader、partitions、boot_app0.bin 在 FQBN 不變時內容完全一樣。
            // 如果已有快取，直接合併進去，不需要從 buildDir 重新讀取。
            // 如果沒有快取，先從這次的 buildDir 提取並建立快取。
            let staticArtifactCache = staticArtifactCaches.get(baseFqbn);
            if (!staticArtifactCache) {
                staticArtifactCache = extractStaticArtifacts(buildDir, boardFqbn);
                if (staticArtifactCache) {
                    staticArtifactCaches.set(baseFqbn, staticArtifactCache);
                    console.log(`[Cache] ✅ ${baseFqbn} 首次編譯完成，已快取 ${Object.keys(staticArtifactCache.artifacts).length} 個靜態產物`);
                }
            }

            // 合併靜態快取到本次 artifacts
            if (staticArtifactCache) {
                for (const [name, data] of Object.entries(staticArtifactCache.artifacts)) {
                    if (!artifacts[name]) {
                        artifacts[name] = data;
                        console.log(`[Compile]   injected cached: ${name} → 0x${staticArtifactCache.flashAddresses[name].toString(16)}`);
                    }
                }
                Object.assign(flashAddresses, staticArtifactCache.flashAddresses);
            }

            // 為非靜態產物（sketch.ino.bin 等）設定 flash 地址
            for (const name of Object.keys(artifacts)) {
                if (flashAddresses[name] !== undefined) continue; // 已在靜態快取中
                const bn = name.includes('/') ? name.split('/').pop() : name;
                if (bn.includes('bootloader'))                          flashAddresses[name] = getEsp32BootloaderAddress(boardFqbn);
                else if (bn === 'boot_app0.bin')                        flashAddresses[name] = 0xe000;
                else if (bn.includes('partitions'))                     flashAddresses[name] = 0x8000;
                else if (bn.endsWith('.bin') && !bn.includes('merged')) flashAddresses[name] = 0x10000;
            }

            // 如果靜態快取中沒有 boot_app0.bin，嘗試注入
            const hasBootApp0 = Object.keys(artifacts).some(k => {
                const bn = k.includes('/') ? k.split('/').pop() : k;
                return bn === 'boot_app0.bin';
            });
            if (!hasBootApp0) {
                const bootApp0Path = findBootApp0();
                if (bootApp0Path) {
                    artifacts['boot_app0.bin'] = fs.readFileSync(bootApp0Path).toString('base64');
                    flashAddresses['boot_app0.bin'] = 0xe000;
                    console.log(`[Compile]   injected boot_app0.bin @ 0xe000 (${fs.statSync(bootApp0Path).size} bytes)`);
                } else {
                    console.warn('[Compile]   WARNING: boot_app0.bin not found! ESP32 may not boot after flashing.');
                }
            }
        }

        console.log(`[Compile] Build ${buildId} artifacts (${Object.keys(artifacts).length}):`, Object.keys(artifacts));
        console.log(`[Compile] flashAddresses:`, flashAddresses);

        res.json({
            success: true,
            buildId,
            board: boardFqbn,
            artifacts,
            flashAddresses,
            stdout: result.output || '',
            artifactCount: Object.keys(artifacts).length,
            ...(otaLease ? {timing:{compileMs:compileElapsed,queueMs:waitMs,cache:otaCacheMode}} : {}),
            ...(projectLayout || {})
        });
        successfulBuild = true;

    } catch (err) {
        const errOutput = err.output || err.message || '未知編譯錯誤';
        console.error(`[Compile] Build ${buildId} FAILED`);
        console.error(`[Compile] Full error output:\n${errOutput.slice(0, 2000)}`);

        res.status(400).json({
            success: false,
            buildId,
            error: errOutput
        });

    } finally {
        releaseCompileSlot();
        if (otaLease) otaLease.finish(successfulBuild);
        else try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (e) { /* ignore */ }
    }
});

// --- 列出已安裝的 Board ---
app.get('/boards', async (req, res) => {
    exec(`${ARDUINO_CLI} board listall --format json 2>&1`, { timeout: 30000 }, (err, stdout) => {
        if (err) return res.status(500).json({ success: false, error: stdout });
        try { res.json({ success: true, boards: JSON.parse(stdout) }); }
        catch (e) { res.status(500).json({ success: false, error: stdout }); }
    });
});

// --- 啟動伺服器 ---
app.listen(PORT, '0.0.0.0', () => {
    warmOtaProfiles().catch(error => console.warn('[OTA cache] startup:',error.message));
    console.log(`\n==============================================`);
    console.log(`  TubitBlock Compiler Server v1.4.0`);
    console.log(`  Listening on http://0.0.0.0:${PORT}`);
    console.log(`  BLE Seed: ${bleSeedAvailable ? '✅ Ready' : '⚠️ Not available'}`);
    console.log(`  Static Cache: ${staticArtifactCaches.size ? '✅ ' + staticArtifactCaches.size + ' board(s)' : '⚠️ Pending first compile'}`);
    console.log(`==============================================\n`);

    // 啟動時診斷
    exec(`${ARDUINO_CLI} version 2>&1`, (err, stdout) => {
        console.log('[Boot] arduino-cli:', err ? `NOT FOUND: ${err.message}` : stdout.trim());
    });
    exec(`${ARDUINO_CLI} core list 2>&1`, (err, stdout) => {
        console.log('[Boot] Installed cores:\n', err ? `ERROR: ${err.message}` : stdout);
    });

    // --- 非 Docker 環境：嘗試自動暖機 ---
    // 如果沒有 seed build（本機開發環境），在伺服器啟動後背景執行一次暖機編譯。
    // 這樣第一個學生的編譯請求就能享受到增量編譯的加速。
    if (!bleSeedAvailable) {
        const warmupSketch = path.join(__dirname, 'ble_warmup');
        if (fs.existsSync(path.join(warmupSketch, 'sketch.ino'))) {
            console.log('[Boot] 🔥 啟動背景暖機編譯（本機模式）...');
            const localSeedDir = path.join(os.tmpdir(), 'tubitblock-ble-seed');
            const localCacheDir = path.join(os.tmpdir(), 'arduino-build-cache');
            fs.mkdirSync(localSeedDir, { recursive: true });
            fs.mkdirSync(localCacheDir, { recursive: true });

            const customLibDir = path.join(__dirname, 'custom_libraries');
            const libFlag = fs.existsSync(customLibDir) ? `--libraries "${customLibDir}"` : '';
            const defaultFqbn = 'esp32:esp32:esp32:JTAGAdapter=default,PSRAM=disabled,PartitionScheme=default,CPUFreq=240,FlashMode=qio,FlashFreq=80,FlashSize=4M,UploadSpeed=460800,LoopCore=1,EventsCore=1,DebugLevel=none,EraseFlash=none,ZigbeeMode=default';

            const warmCmd = `"${ARDUINO_CLI}" compile --fqbn "${defaultFqbn}" ${libFlag} --build-cache-path "${localCacheDir}" --build-path "${localSeedDir}" "${warmupSketch}" 2>&1`;
            console.log(`[Boot] Warmup cmd: ${warmCmd.slice(0, 200)}...`);

            const warmStart = Date.now();
            exec(warmCmd, { timeout: 600000, maxBuffer: 10 * 1024 * 1024 }, (err, stdout) => {
                const elapsed = Math.round((Date.now() - warmStart) / 1000);
                if (err) {
                    console.error(`[Boot] ❌ 暖機編譯失敗 (${elapsed}s): ${(stdout || err.message).slice(0, 500)}`);
                } else {
                    console.log(`[Boot] ✅ 暖機編譯完成 (${elapsed}s)`);
                    // 更新全域狀態，讓後續編譯請求可以使用 seed
                    bleSeedAvailable = true;
                    // 將 BLE_SEED_DIR 指向本地 seed（透過修改 copySeedBuild 的來源）
                    // 由於 BLE_SEED_DIR 是 const，改用動態檢查
                    try {
                        // 建立 symlink 讓 copySeedBuild 可以找到
                        if (!fs.existsSync(BLE_SEED_DIR)) {
                            fs.symlinkSync(localSeedDir, BLE_SEED_DIR);
                            console.log(`[Boot] 已建立 symlink: ${BLE_SEED_DIR} → ${localSeedDir}`);
                        }
                    } catch (linkErr) {
                        // symlink 失敗（可能沒權限），直接複製
                        console.log(`[Boot] Symlink 失敗，直接使用本地 seed: ${localSeedDir}`);
                    }

                    // 提取靜態產物快取
                    if (!staticArtifactCaches.has('esp32:esp32:esp32')) {
                        const localSeedCache = extractStaticArtifacts(localSeedDir, 'esp32:esp32:esp32');
                        if (localSeedCache) {
                            staticArtifactCaches.set('esp32:esp32:esp32', localSeedCache);
                            console.log(`[Boot] ✅ 已從暖機結果快取 ${Object.keys(localSeedCache.artifacts).length} 個靜態產物`);
                        }
                    }
                }
            });
        }
    }
});
