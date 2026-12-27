import { readFile,readdir,mkdir,writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { strict as assert } from 'node:assert'
const root=new URL('../',import.meta.url)
const read=p=>readFile(new URL(p,root))
const json=async p=>JSON.parse(await read(p))
const companies={
  'playcanvas':['2.5.0','MIT','PlayCanvas Ltd.'],
  'typescript':['5.8.3','Apache-2.0','Microsoft'],
  'playwright':['1.66.0','Apache-2.0','Microsoft'],
  'playwright-core':['1.66.0','Apache-2.0','Microsoft'],
  '@types/webxr':['0.5.24','MIT','DefinitelyTyped / Microsoft'],
  '@webgpu/types':['0.1.74','BSD-3-Clause','WebGPU Developers']
}
const packages=[],notices={}
for(const project of ['starter','solution']){
  const lock=(await json(project+'/package-lock.json')).packages
  const declared=await json(project+'/package.json')
  for(const [folder,pkg] of Object.entries(lock)){
    if(folder==='')continue
    const dir=project+'/'+folder+'/'
    const {name,version,license}=await json(dir+'package.json')
    const [v,id,author]=companies[name]
    assert.equal(license,id);assert.equal(pkg.license,id)
    assert.equal(version,v);assert.equal(pkg.version,v)
    assert.ok(pkg.integrity.startsWith('sha512-')&&pkg.resolved.startsWith('https://registry.npmjs.org/'))
    const direct=declared.dependencies[name]||declared.devDependencies[name]
    if(direct)assert.equal(direct,v)
    const files=(await readdir(new URL(dir,root),{recursive:true})).filter(path=>/license|notice/i.test(path.split('/').pop())).sort()
    assert.ok(files.includes(name==='typescript'?'LICENSE.txt':'LICENSE'))
    for(const f of files){
      const dest='licenses/'+name+'/'+f
      const bytes=await read(dir+f)
      assert.ok(bytes.equals(await read(dest)),dest)
      notices[dest]=createHash('sha256').update(bytes).digest('hex')
    }
    packages.push({project,name,version,license,author,kind:direct?'direct':'transitive',source:pkg.resolved,files:files.length})
  }
  assert.ok((await read(project+'/dist/playcanvas.mjs')).equals(await read(project+'/node_modules/playcanvas/build/playcanvas.min.mjs')))
  assert.ok((await read(project+'/dist/PLAYCANVAS-LICENSE.txt')).equals(await read('licenses/playcanvas/LICENSE')))
}
const summary={ok:true,entries:packages.length,distinct:new Set(packages.map(p=>p.name)).size,noticeFiles:Object.keys(notices).length}
await mkdir(new URL('reports/',root),{recursive:true})
await writeFile(new URL('reports/licenses.json',root),JSON.stringify({...summary,packages,notices},null,2)+'\n')
console.log(summary)
