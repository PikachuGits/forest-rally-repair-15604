import { chromium } from '../solution/node_modules/playwright/index.mjs'
import { serve } from '../solution/server.mjs'
import { mkdir,writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
export const folder=(kind)=>fileURLToPath(new URL('../reports/'+kind+'/',import.meta.url))
export async function session(kind, controlled=false, boot=serve) {
  const dir=folder(kind)
  await mkdir(dir,{recursive:true})
  const {server,url}=await boot(0)
  let browser
  try {
    browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
    const page=await browser.newPage({viewport:{width:1280,height:720}})
    const errors=[]
    page.on('pageerror',err=>errors.push(err.message))
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
    if(controlled)await page.addInitScript(virtualTime)
    return {page,dir,errors,version:browser.version(),url:url+'?trace',
      shot:name=>page.screenshot({path:dir+name+'.png'}),
      save:(name,data)=>writeFile(dir+name,typeof data==='string'?data:JSON.stringify(data,null,2)+'\n'),
      close:async()=>{await browser.close();server.close()}}
  }catch(e){await browser?.close();server.close();throw e}
}
// Advance real game timers with no state access. RAF painting is independent.
function virtualTime() {
  let ticks=0,queue=[],timers=[],rows=[]
  const realInterval=window.setInterval
  Object.defineProperty(performance,'now',{value:()=>ticks*1000/30})
  window.setInterval=(fn,ms,...args)=>{
    if(Math.abs(ms-1000/30)>.00001)return realInterval(fn,ms,...args)
    timers.push(()=>fn(...args))
    return -timers.length
  }
  window.requestAnimationFrame=fn=>queue.push(fn)
  window.addEventListener('rally-frame',e=>rows.push(e.detail))
  window.advanceClock=n=>{
    for(let i=0;i<n;i++){ticks++;timers.forEach(fn=>fn())}
    const raf=queue;queue=[];raf.forEach(fn=>fn(performance.now()))
    const out=rows;rows=[];return out
  }
}
export const assert=(condition,msg)=>{if(!condition)throw new Error(msg)}
