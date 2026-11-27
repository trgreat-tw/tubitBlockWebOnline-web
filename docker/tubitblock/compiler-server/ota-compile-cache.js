const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {execFile} = require('node:child_process');
const {promisify} = require('node:util');

const cp = promisify(execFile);
const wifiBoard = 'esp32:esp32:esp32:PartitionScheme=default_8MB,FlashSize=8M,FlashMode=dio,FlashFreq=40';
const boardProfiles = new Set([
    'esp32:esp32:esp32:PartitionScheme=min_spiffs,FlashSize=4M,FlashMode=dio,FlashFreq=40',
    wifiBoard
]);
const projectToken = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
const commonSources = ['OTA_Entry.ino','TuBitBootScreen.h','TuBitMotorStop.h','UserProgram.cpp'];
const bleSources = [...commonSources,'TuBitBleOta.h'];
const wifiSources = [...commonSources,'TuBitWifiOta.h','TuBitOtaMode.h','LabNetwork.h','LabPage.h','SetupPage.h','Md5Js.h'];
const idleMs = 15 * 60 * 1000;
const maxProjects = 24;

function managedLibraryRevision(directories) {
    const hash = createHash('sha256');
    for (const dir of directories) {
        hash.update(dir).update('\0');
        const files = fs.readdirSync(dir,{recursive:true,withFileTypes:true});
        const paths = files.filter(file => !file.isDirectory())
            .map(file => path.join(file.parentPath ?? file.path,file.name)).sort();
        for (const file of paths) {
            const stat = fs.statSync(file);
            hash.update(JSON.stringify([file,stat.size,stat.mtimeMs,stat.ctimeMs])).update('\n');
        }
    }
    return hash.digest('hex');
}

function sourceProfile(board,files) {
    const names = new Set(files.map(file=>file.name));
    const matches = expected=>files.length === expected.length && expected.every(name=>names.has(name));
    if (board === wifiBoard && matches(wifiSources)) return 'wifi';
    if (boardProfiles.has(board) && matches(bleSources)) return 'ble';
    return null;
}

function stripProjectFiles(entry) {
    fs.rmSync(entry.sketchDir,{recursive:true,force:true});
    fs.rmSync(path.join(entry.buildDir,'sketch'),{recursive:true,force:true});
    for (const file of fs.readdirSync(entry.buildDir)) {
        if (file.startsWith('sketch.ino.')) fs.rmSync(path.join(entry.buildDir,file),{force:true});
    }
}

class OtaCompileCache {
    constructor(root) {
        this.root=root;
        this.projects=new Map();
        this.seeds=new Map();
        this.initialized=false;
        const timer=setInterval(()=>this.prune(),60000);
        timer.unref();
    }

    initialize() {
        if (this.initialized) return;
        // This directory belongs to this compiler instance and contains temporary files.
        fs.rmSync(this.root,{recursive:true,force:true});
        fs.mkdirSync(this.root,{mode:0o700,recursive:true});
        this.initialized=true;
    }

    profile(board,directories,transport='ble') {
        return transport+'\n'+board+'\n'+managedLibraryRevision(directories);
    }

    remove(key,entry) {
        entry.invalid=true;
        this.projects.delete(key);
        try { fs.rmSync(entry.temp,{recursive:true,force:true}); }
        catch(error) { console.warn('[OTA cache] cleanup:',error.message); }
    }

    prune() {
        const now=Date.now();
        for (const [key,entry] of this.projects) {
            if (!entry.users && now-entry.lastUsed>=idleMs) this.remove(key,entry);
        }
    }

    async acquire(body,board,files,directories) {
        if (typeof body.compileProject !== 'string' || !projectToken.test(body.compileProject) ||
            body.entryFile !== 'OTA_Entry.ino') return null;
        const transport=sourceProfile(board,files);
        if (!transport) return null;
        this.initialize();
        this.prune();
        const profile=this.profile(board,directories,transport);
        const key=body.compileProject.toLowerCase()+'\n'+profile;
        let entry=this.projects.get(key);
        if (!entry) {
            if (this.projects.size>=maxProjects) {
                const oldest=[...this.projects].filter(([,item])=>!item.users)
                    .sort(([,a],[,b])=>a.lastUsed-b.lastUsed)[0];
                if (!oldest) return null;
                this.remove(...oldest);
            }
            const temp=fs.mkdtempSync(path.join(this.root,'project-'));
            entry={temp,sketchDir:path.join(temp,'sketch'),buildDir:path.join(temp,'build'),
                profile,users:0,tail:Promise.resolve(),lastUsed:Date.now(),sources:new Map(),ready:false};
            this.projects.set(key,entry);
        }
        const queued=entry.tail;
        let release;
        entry.tail=new Promise(resolve=>{release=resolve;});
        entry.users++;
        await queued;
        if (entry.invalid) {
            entry.users--;
            release();
            return null;
        }
        return {
            ...entry,
            writeSource:(file,content)=>{
                const hash=createHash('sha256').update(content).digest('hex');
                const previous=entry.sources.get(file);
                // Preserve timestamps across requests only for exactly unchanged input.
                const mtime=previous?.hash===hash ? previous.mtime : Date.now();
                fs.writeFileSync(file,content,'utf8');
                fs.utimesSync(file,mtime/1000,mtime/1000);
                entry.sources.set(file,{hash,mtime});
            },
            finish:success=>{
                try {
                    if (success) {
                        stripProjectFiles(entry);
                        entry.ready=true;
                    } else this.remove(key,entry);
                } catch(error) {
                    console.warn('[OTA cache] discarded:',error.message);
                    this.remove(key,entry);
                } finally {
                    entry.lastUsed=Date.now();
                    entry.users--;
                    release();
                }
            }
        };
    }

    createSeed(profile) {
        this.initialize();
        const temp=fs.mkdtempSync(path.join(this.root,'seed-'));
        return {profile,temp,sketchDir:path.join(temp,'sketch'),buildDir:path.join(temp,'build')};
    }

    async copySeed(lease) {
        const seed=this.seeds.get(lease.profile);
        if (!seed) return false;
        try {
            await cp('cp',['-a',seed.buildDir+'/.',lease.buildDir]);
            const options=path.join(lease.buildDir,'build.options.json');
            const settings=JSON.parse(fs.readFileSync(options,'utf8'));
            settings.sketchLocation=lease.sketchDir;
            fs.writeFileSync(options,JSON.stringify(settings));
            for (const file of fs.readdirSync(lease.buildDir,{recursive:true,withFileTypes:true})) {
                if (!file.isFile() || !file.name.endsWith('.d')) continue;
                const target=path.join(file.parentPath ?? file.path,file.name);
                let content=fs.readFileSync(target,'utf8');
                content=content.replaceAll(seed.buildDir+'/',lease.buildDir+'/')
                    .replaceAll(seed.sketchDir+'/',lease.sketchDir+'/');
                fs.writeFileSync(target,content);
            }
            return true;
        } catch(error) {
            console.warn('[OTA cache] could not copy board seed:',error.message);
            fs.rmSync(lease.buildDir,{recursive:true,force:true});
            fs.mkdirSync(lease.buildDir,{recursive:true});
            return false;
        }
    }
}

module.exports={OtaCompileCache,boardProfiles,sourceProfile};
