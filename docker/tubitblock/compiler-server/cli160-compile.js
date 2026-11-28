const path = require('node:path');
const {execFile} = require('node:child_process');

const cacheRoot = path.resolve(process.env.ARDUINO_BUILD_CACHE_PATH || '/tmp/tubitblock-cli160-cache');

function table(columns, records) {
    const rows = [columns, ...records];
    const widths = columns.map((_, index) => Math.max(...rows.map(row => row[index].length)));
    return rows.map(row => row.map((value, index) => index === row.length - 1 ? value : value.padEnd(widths[index])).join(' ')).join('\n');
}

function summarize(report, stderr) {
    const details = report.builder_result || {};
    const libraries = (details.used_libraries || []).map(lib => ({
        name: lib.name, version: lib.version || '', path: lib.install_dir
    }));
    const platforms = [...new Map([details.board_platform, details.build_platform].filter(Boolean)
        .map(platform => [platform.id, {id: platform.id, version: platform.version, path: platform.install_dir}])).values()];
    const libraryTable = libraries.length ? table(['Used library', 'Version', 'Path'], libraries.map(lib => [lib.name, lib.version, lib.path])) : '';
    const platformTable = platforms.length ? table(['Used platform', 'Version', 'Path'], platforms.map(platform => [platform.id, platform.version, platform.path])) : '';
    const output = [report.compiler_out, report.compiler_err, libraryTable, platformTable, report.error, stderr]
        .filter(value => typeof value === 'string' && value.trim()).map(value => value.trimEnd()).join('\n\n');
    return {output, libraries, platforms};
}

function compileProject(cli, args, buildDir) {
    const options = {timeout: 300000, maxBuffer: 32 * 1024 * 1024,
        env: {...process.env, ARDUINO_BUILD_CACHE_PATH: cacheRoot}};
    return new Promise((resolve, reject) => {
        execFile(cli, [...args, '--json'], options, (error, stdout, stderr) => {
            let report;
            try { report = JSON.parse(stdout); }
            catch {
                return reject(Error(stderr || error?.message || 'Arduino CLI returned invalid JSON'));
            }
            const summary = summarize(report, stderr);
            const reportedPath = report.builder_result?.build_path;
            let cachedProjectDir;
            if (!buildDir && reportedPath) {
                const resolved = path.resolve(reportedPath);
                if (path.dirname(resolved) !== path.join(cacheRoot, 'sketches') || !/^[a-f0-9]{32}$/i.test(path.basename(resolved))) {
                    return reject(Error('Arduino CLI returned an unexpected build directory'));
                }
                cachedProjectDir = resolved;
            }
            if (error || !report.success || !(buildDir || cachedProjectDir)) {
                return reject(Object.assign(Error(summary.output || error?.message || 'Arduino CLI build failed'), {cachedProjectDir}));
            }
            resolve({...summary, buildDir: buildDir || cachedProjectDir, cachedProjectDir});
        });
    });
}

module.exports = {compileProject};
