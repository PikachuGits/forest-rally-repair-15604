import { session,assert } from './common.mjs'
const {page,url,version,shot,save,errors,close}=await session('live')
const summary={chromium:version,clock:'native',runs:[],errors}
try{
  await page.addInitScript(()=>{
    window.historyLog=[]
    let prev
    addEventListener('rally-frame',({detail:{keys,state:s}})=>{
      if(!prev||Object.keys(keys).length||s.mode!==prev.mode||s.gates!==prev.gates||s.frame%30===0&&s.frame!==prev.frame){
        window.historyLog.push({wallMs:Math.round(performance.now()),keys,...s})
      }
      prev=s
    })
  })
  await page.goto(url)
  await page.waitForSelector('#start')
  await page.waitForSelector('#loading',{state:'hidden'})
  await shot('start')
  const click=id=>page.locator(id).click()
  const key=k=>page.keyboard.press(k)
  const reach=n=>page.waitForFunction(n=>Number(document.querySelector('#lane').textContent.split('　')[1]?.split(' ')[0])>=n,n,{timeout:13000})
  const result=async mode=>{
    await page.waitForSelector('#overlay',{timeout:10000})
    const row=await page.evaluate(()=>window.historyLog.at(-1))
    assert(row.mode===mode,'Expected '+mode+' got '+JSON.stringify(row))
    return row
  }
  const reset=async()=>{
    await click('#again')
    await page.waitForSelector('#start')
    const s=await page.evaluate(()=>window.historyLog.at(-1))
    assert(s.mode==='ready'&&s.distance===0&&s.coins===2&&s.gates===0&&s.hp===100,'Reset failed')
  }
  for(const late of [false,true]){
    if(late)await key('Enter')
    else await click('#start')
    await reach(48)
    if(!late){
      await key('Escape');await result('paused');await shot('paused')
      await click('#again')
    }
    for(let lap=0;lap<(late?2:3);lap++){
      const d=lap*600
      await reach(d+134)
      if(lap===1)await click('footer [data-key="D"]')
      else await key('d')
      if(lap<2){
        await reach(d+(late&&lap===1?244:209))
        if(lap===0)await click('footer [data-key="Space"]')
        else await key('Space')
        await reach(d+(late&&lap===1?252:217))
        if(!late||lap===1)await shot(late?'outside':'repair'+(lap+1))
      }
      await reach(d+464)
      if(lap===0)await click('footer [data-key="A"]')
      else await key('a')
    }
    const end=await result(late?'flat':'finish')
    assert(late?end.hp===0&&end.coins===1&&end.frame===1323:end.gates===9&&end.hp===6&&end.frame===1800&&end.coins===0,'Bad end '+JSON.stringify(end))
    await shot(late?'flat':'finish')
    summary.runs.push(end)
    console.log(JSON.stringify(end))
    await reset()
  }
  const log=await page.evaluate(()=>window.historyLog)
  const repairs=log.filter(x=>x.keys.Space)
  assert(repairs.length===4&&repairs[0].hp===100&&repairs[1].hp===83&&repairs[3].hp===48&&repairs[3].coins===1,'Repair check')
  assert(!errors.length,errors.join('\n'))
  summary.repairs=repairs;summary.reset=log.at(-1)
  summary.score={'9 gates':1,'repair cap':1,'no charge outside':1,'finish in time':1}
  summary.ok=true
}finally{
  await save('live.jsonl',await page.evaluate(()=>window.historyLog.map(row=>JSON.stringify(row)).join('\n')+'\n'))
  await save('summary.json',summary)
  await close()
}
