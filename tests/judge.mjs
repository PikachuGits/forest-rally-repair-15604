import { readFile } from 'node:fs/promises'
import { isDeepStrictEqual } from 'node:util'
import { session,assert } from './common.mjs'
import { cases,anchors,schedule } from './cases.mjs'
import { expected } from './oracle.mjs'

const target=process.env.TARGET
const selected=process.env.CASE
const {page,errors,url,shot,save,version,close}=await session(process.env.CHECK_DIR==='mutation'?'mutation':target?'alternate':selected?'single':'controlled',true)
const summary={ok:false,engine:'PlayCanvas 2.5.0',chromium:version,node:process.version,seed:15604,
  clock:'30 Hz • virtual monotonic clock • browser keyboard',module:target?'alternate':'solution',
  count:0,frames:0,tests:{},errors}
const log=[]
function fail(id,tick,expected,actual,field){
  const diff={id,tick,frame:expected.state.frame,field,expected:expected.state[field],actual:actual?.state?.[field],expectedRow:expected,actualRow:actual}
  summary.firstDifference=diff
  throw new Error(JSON.stringify(diff))
}
async function advance(n){return page.evaluate(n=>window.advanceClock(n),n)}
try{
  if(target){
    const body=await readFile(target,'utf8')
    await page.route('**/rules.js',route=>route.fulfill({status:200,body,contentType:'text/javascript'}))
  }
  await page.goto(url)
  await advance(0)
  summary.webgl2=await page.evaluate(()=>!!document.querySelector('canvas').getContext('webgl2'))
  assert(summary.webgl2,'WebGL2 unavailable')
  if(!target)await shot('start')
  for(const [id,spec] of Object.entries(cases)){
    if(selected&&selected!==id)continue
    const rows=schedule(spec),truth=expected(rows)
    let from=0,held=false,last,finish
    while(from<rows.length){
      const first=rows[from]
      if(first.held!==held){
        if(first.held)await page.keyboard.down('s')
        else await page.keyboard.up('s')
        held=first.held
      }
      for(const token of first.tokens)await page.keyboard.press(token==='Esc'?'Escape':token.length===1?token.toLowerCase():token)
      let to=from+1
      // Paint on every input, every special frame and at least once per 30 steps.
      while(to<rows.length&&to-from<30&&!first.tokens.length&&!rows[to-1].shot&&
        rows[to].stage===first.stage&&rows[to].held===held&&!rows[to].tokens.length&&
        !anchors[id]?.[truth[to-1].state.frame])to++
      const actual=await advance(to-from)
      assert(actual.length===to-from,id+' tick '+(from+1)+' expected '+(to-from)+' rows got '+actual.length)
      for(let i=from;i<to;i++){
        const row=rows[i],got=actual[i-from],want=truth[i]
        const record={id,tick:i+1,stage:row.stage,press:row.tokens,heldS:row.held,expected:want,actual:got}
        log.push(JSON.stringify(record))
        summary.count++
        if(row.stage==='race')summary.frames++
        for(const field of Object.keys(want.state)){
          if(want.state[field]!==got.state[field])fail(id,i+1,want,got,field)
        }
        if(!isDeepStrictEqual(want.keys,got.keys))fail(id,i+1,want,got,'keys')
        if(row.stage==='race'){
          const fixed=anchors[id]?.[got.state.frame]||{}
          for(const [k,v] of Object.entries(fixed))assert(got.state[k]===v,id+' anchor '+got.state.frame+' expected '+k+'='+v)
          finish=got.state
        }
        last=got.state
      }
      const end=rows[to-1]
      if(end.shot){
        const ui=await page.evaluate(()=>{
          const text=id=>document.getElementById(id).textContent
          return {hp:text('hp'),coins:text('coins'),frame:text('frame'),gates:text('gates'),home:!document.getElementById('home').hidden,mode:document.getElementById('overlay').hidden?'':text('result')}
        })
        const names={finish:'林海征服者',flat:'轮胎耗尽',timeout:'时间耗尽',miss:'漏过检查门',paused:'已暂停'}
        assert(last.mode==='ready'?ui.home:
          ui.hp===String(last.hp)&&ui.coins===last.coins+' / 2'&&ui.gates==='过门 '+last.gates+' / 9'&&
          ui.frame==='帧 '+last.frame+' / 1860'&&ui.mode===(names[last.mode]||''),id+' HUD '+end.shot+' '+JSON.stringify(ui))
        await shot(id+'-'+end.shot)
      }
      from=to
    }
    summary.tests[id]={racingFrames:spec.end,ticks:rows.length,lastRace:finish,afterR:last}
    if(id==='T13'&&!selected)assert(isDeepStrictEqual(summary.tests.T1.lastRace,finish),'Repeat differs')
    console.log(id+' PASS '+JSON.stringify(finish))
  }
  assert(summary.count>0,'Unknown CASE')
  assert(!errors.length,errors.join('\n'))
  summary.ok=true
  console.log('PASS racing frames='+summary.frames+' ticks='+summary.count+' WebGL2='+summary.webgl2)
} catch(error){
  console.error(String(error.message));process.exitCode=1
} finally{
  await save('frames.jsonl',log.join('\n')+'\n')
  await save('summary.json',summary)
  await close()
}
