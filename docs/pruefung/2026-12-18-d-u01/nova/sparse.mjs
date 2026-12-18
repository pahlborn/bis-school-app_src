import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
import {strict as assert} from 'node:assert'
const app=process.env.APP,base='/workspace/work/u01/app'
const tree=dir=>execFileSync('git',['rev-parse','HEAD:docs'],{cwd:dir,encoding:'utf8'}).trim()
assert.equal(tree(app),tree(base))
console.log('Identisches docs-Verzeichnis als Lesequelle:',tree(base))
const read=fs.readFileSync
fs.readFileSync=function(file,...args){
 const path=file instanceof URL?fileURLToPath(file):file
 if(typeof path==='string'&&path.startsWith(app+'/docs/')&&!fs.existsSync(path))
 return read(base+path.slice(app.length),...args)
 return read(file,...args)
}
