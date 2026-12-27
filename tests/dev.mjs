import { spawn } from 'node:child_process'
import { chromium } from '../solution/node_modules/playwright/index.mjs'
import { fileURLToPath } from 'node:url'
import { mkdir,writeFile } from 'node:fs/promises'
import { strict as assert } from 'node:assert'
const root=new URL('../',import.meta.url)
const results=[]
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try {
  for(const name of ['starter','solution']){
    const windows=process.platform==='win32'
    const child=spawn(windows?'npm.cmd':'npm',['run','dev'],{
      cwd:fileURLToPath(new URL(name+'/',root)),env:{...process.env,PORT:'0'},detached:!windows,
      shell:windows,stdio:['ignore','pipe','inherit']})
    try{
      const url=await new Promise((resolve,reject)=>{
        const timeout=setTimeout(()=>reject(new Error('Local server timeout')),45000)
        let log=''
        child.stdout.on('data',bytes=>{
          log+=bytes
          const hit=log.match(/http:\/\/127\.0\.0\.1:\d+\//)
          if(hit){clearTimeout(timeout);resolve(hit[0])}
        })
        child.on('exit',code=>{clearTimeout(timeout);reject(new Error('Early exit '+code))})
      })
      const page=await browser.newPage({viewport:{width:1280,height:720}})
      const errors=[]
      page.on('pageerror',e=>errors.push(e.message))
      const response=await page.goto(url)
      await page.waitForSelector('#loading',{state:'hidden',timeout:15000})
      const webgl2=await page.evaluate(()=>!!document.querySelector('canvas').getContext('webgl2'))
      assert.equal(response.status(),200);assert.ok(webgl2)
      await page.keyboard.press('Enter')
      await page.waitForFunction(name=>name==='starter'?document.querySelector('#out').textContent.includes('run'):!document.getElementById('hud').hidden,name,{timeout:5000})
      assert.deepEqual(errors,[])
      results.push({name,command:'npm run dev',port:'auto',http:response.status(),webgl2,title:await page.title(),enter:true,errors})
      await page.close()
    }finally{
      if(child.exitCode===null){
        if(windows)spawn('taskkill',['/pid',String(child.pid),'/t','/f'])
        else process.kill(-child.pid,'SIGTERM') // isolated npm process group started above
      }
    }
  }
  const report={node:process.version,browser:browser.version(),results}
  await mkdir(new URL('reports/',root),{recursive:true})
  await writeFile(new URL('reports/dev.json',root),JSON.stringify(report,null,2)+'\n')
  console.log(JSON.stringify(report))
}finally{await browser.close()}
