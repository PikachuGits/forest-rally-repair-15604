// Offline audit of saved observations. No game runtime is imported here.
import { readFile,stat } from 'node:fs/promises'
import { strict as assert } from 'node:assert'
import { createHash } from 'node:crypto'
import { cases,schedule,anchors } from './cases.mjs'
import { expected } from './oracle.mjs'
const dir=process.argv[2]==='reports'?'reports':'evidence'
const path=p=>new URL('../'+dir+'/'+p,import.meta.url)
const text=async p=>readFile(path(p),'utf8')
const json=async p=>JSON.parse(await text(p))
const lines=async p=>(await text(p)).trim().split('\n').map(line=>JSON.parse(line))
const shot=async p=>assert.ok((await stat(path(p+'.png'))).size>20000,p)
const report=await json('controlled/summary.json')
assert.ok(report.ok&&report.webgl2&&report.errors.length===0)
const frames=await lines('controlled/frames.jsonl')
let tickCount=0,races=0
for(const [id,spec] of Object.entries(cases)){
  const seq=schedule(spec),exp=expected(seq)
  let last
  for(const [i,r] of seq.entries()){
    const stored=frames[tickCount++]
    assert.deepEqual(stored,{id,tick:i+1,stage:r.stage,press:r.tokens,heldS:r.held,expected:exp[i],actual:exp[i]},id+' step '+(i+1))
    if(r.stage==='race'){
      races++
      last=stored.actual.state
      for(const [k,v] of Object.entries(anchors[id]?.[last.frame]||{}))assert.equal(last[k],v)
    }
    if(r.shot)await shot('controlled/'+id+'-'+r.shot)
  }
  assert.deepEqual(report.tests[id].lastRace,last)
  assert.deepEqual(report.tests[id].afterR,exp.at(-1).state)
}
assert.equal(report.count,frames.length);assert.equal(tickCount,frames.length)
assert.equal(report.frames,races);assert.equal(races,15282);assert.equal(tickCount,15373)
assert.deepEqual(report.tests.T13.lastRace,report.tests.T1.lastRace)
const proof=await json('mutation/proof.json'),bad=await lines('mutation/frames.jsonl')
assert.ok(proof.caught&&proof.judgeExit===1&&proof.diff.id==='T2'&&proof.diff.frame===841)
assert.equal(bad.length,843)
for(const r of bad.slice(0,-1))assert.deepEqual(r.expected,r.actual)
assert.deepEqual(bad.at(-1).actual,proof.diff.actualRow)
assert.equal(bad.at(-1).actual.state.hp,83);assert.equal(bad.at(-1).expected.state.hp,48)
assert.equal(bad.at(-1).actual.state.coins,0);assert.equal(bad.at(-1).expected.state.coins,1)
const live=await json('live/summary.json'),events=await lines('live/live.jsonl')
assert.ok(live.ok&&live.clock==='native'&&!live.errors.length)
assert.deepEqual(live.repairs,events.filter(r=>r.keys.Space))
assert.deepEqual(live.runs,events.filter(r=>['finish','flat'].includes(r.mode)))
const [first,second,again,out]=live.repairs
assert.ok(first.hp===100&&first.coins===1&&second.hp===83&&second.coins===0)
assert.ok(again.hp===100&&again.coins===1&&out.distance>840&&out.hp===48&&out.coins===1)
const [win,loss]=live.runs
assert.ok(win.mode==='finish'&&win.gates===9&&win.hp===6&&win.distance===1800&&win.frame===1800)
assert.ok(loss.mode==='flat'&&loss.frame===1323&&loss.hp===0&&loss.coins===1)
assert.equal(live.reset.mode,'ready')
for(const p of ['live/start','live/repair1','live/repair2','live/paused','live/outside','live/finish','live/flat','starter/starter'])await shot(p)
assert.ok((await json('starter/summary.json')).ok)
const dev=await json('dev.json')
assert.equal(dev.results.length,2)
for(const r of dev.results)assert.ok(r.http===200&&r.webgl2&&r.enter&&r.errors.length===0)
const licenses=await json('licenses.json')
assert.ok(licenses.ok&&licenses.distinct===6&&licenses.entries===10&&licenses.noticeFiles===19)
for(const [file,digest] of Object.entries(licenses.notices)){
  assert.equal(createHash('sha256').update(await readFile(new URL('../'+file,import.meta.url))).digest('hex'),digest)
}
console.log('PASS '+dir+' • '+Object.keys(cases).length+' cases • '+races+' race frames • '+tickCount+' clock steps • mutation • 2 live drives • 2 dev starts • licenses')
