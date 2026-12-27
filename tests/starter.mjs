import { serve } from '../starter/server.mjs'
import { session,assert } from './common.mjs'
const {page,url,errors,shot,save,close,version}=await session('starter',false,serve)
try{
  await page.goto(url)
  await page.waitForSelector('#loading',{state:'hidden'})
  const device=await page.evaluate(()=>{
    const cv=document.querySelector('canvas')
    return {webgl2:!!cv.getContext('webgl2'),width:cv.width,height:cv.height}
  })
  assert(device.webgl2&&device.width>=1000,'Canvas')
  const log=[]
  for(const [key,expected] of [['Enter','run'],['d','右道'],['a','左道'],['r','ready']]){
    await page.keyboard.press(key)
    await page.waitForFunction(expected=>document.getElementById('out').textContent.includes(expected),expected,{timeout:5000})
    const actual=await page.locator('#out').textContent(),label=await page.locator('#input').textContent()
    assert(label.endsWith(key==='Enter'?key:key.toUpperCase()),label)
    log.push({key,expected,actual,label})
    if(key==='d')await shot('starter')
  }
  assert(!errors.length,errors.join('\n'))
  const report={chromium:version,device,log,errors,ok:true}
  await save('summary.json',report)
  console.log(JSON.stringify(report))
} finally {await close()}
