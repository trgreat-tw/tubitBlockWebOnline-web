const {execFile} = require('node:child_process');
const {promisify} = require('node:util');
const run = promisify(execFile);

function normalizeBoardList(list, coreText) {
    const versions = new Map();
    for (const line of coreText.split('\n')) {
        const match = /^(\S+:\S+)\s+(\S+)\s+(\S+)\s+/.exec(line.trim());
        if (match) versions.set(match[1], {installed:match[2], latest:match[3]});
    }
    return {...list, boards:list.boards.map(board => {
        const platform = board.platform;
        if (!platform?.metadata || !platform.release) return board;
        const metadata = platform.metadata;
        return {...board, platform:{
            id:metadata.id,
            installed:versions.get(metadata.id)?.installed ?? platform.release.version,
            latest:versions.get(metadata.id)?.latest,
            name:platform.release.name,
            maintainer:metadata.maintainer,
            website:metadata.website,
            email:metadata.email,
            indexed:metadata.indexed
        }};
    })};
}

async function readBoards(cli) {
    const options = {timeout:30000, maxBuffer:32*1024*1024};
    const {stdout:cores} = await run(cli, ['core','list'], options);
    const {stdout} = await run(cli, ['board','listall','--json'], options);
    const parsed = JSON.parse(stdout);
    if (!Array.isArray(parsed.boards)) throw new Error('CLI returned no board list');
    return normalizeBoardList(parsed, cores);
}

module.exports = {readBoards, normalizeBoardList};
