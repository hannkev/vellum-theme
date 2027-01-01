// Compare or copy theme files only. Resolve the target from the caller's directory.
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const [target,flag,...rest]=process.argv.slice(2)
if(!target||target.startsWith('-')||(flag!==undefined&&flag!=='--apply')||rest.length){
 console.error('Usage: node tools/sync.mjs <site-directory> [--apply]')
 process.exit(2)
}
const apply=flag==='--apply'
const src=fs.realpathSync(fileURLToPath(new URL('../',import.meta.url)))
const dest=fs.realpathSync(path.resolve(target))
if(!path.relative(src,dest)||!fs.statSync(path.join(dest,'hugo.toml'),{throwIfNoEntry:false})?.isFile()){
 throw Error('Choose a different Hugo site containing hugo.toml')
}
console.log('Target:',dest)
const pending=[]
function visit(dir){
 for(const root of [src,dest]){
  if(fs.lstatSync(path.join(root,dir),{throwIfNoEntry:false})?.isSymbolicLink())throw Error('Unexpected symlink: '+dir)
 }
 for(const entry of fs.readdirSync(path.join(src,dir),{withFileTypes:true})){
  const file=path.join(dir,entry.name)
  if(entry.isSymbolicLink())throw Error('Unexpected symlink: '+file)
  if(entry.isDirectory()){visit(file);continue}
  const from=path.join(src,file),to=path.join(dest,file)
  const existing=fs.lstatSync(to,{throwIfNoEntry:false})
  if(existing&&!existing.isFile())throw Error('Unexpected destination: '+to)
  if(existing&&fs.readFileSync(from).equals(fs.readFileSync(to)))continue
  pending.push(file)
  if(apply){
   fs.mkdirSync(path.dirname(to),{recursive:true})
   fs.copyFileSync(from,to)
  }
 }
}
for(const dir of ['assets','layouts'])visit(dir)
console.log(apply?'Synced':'Different',pending.length,pending.join(', '))
if(!apply&&pending.length)process.exitCode=1
