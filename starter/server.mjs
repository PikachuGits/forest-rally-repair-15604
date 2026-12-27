import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
export function serve(port=0) {
  const server=createServer(async (req,res)=>{
    try {
      const name=req.url.split('?')[0].slice(1)||'index.html'
      if(!/^[\w.-]+\.(html|css|js|mjs|txt)$/.test(name)) throw new Error()
      const data=await readFile(new URL('./dist/'+name,import.meta.url))
      const type=({css:'text/css',html:'text/html',txt:'text/plain'})[name.split('.').pop()]||'text/javascript'
      res.writeHead(200,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store'})
      res.end(data)
    } catch {res.writeHead(404);res.end()}
  })
  return new Promise((resolve,reject)=>{
    server.once('error',reject)
    server.listen(port,'127.0.0.1',()=>resolve({server,url:'http://127.0.0.1:'+server.address().port+'/'}))
  })
}
if(import.meta.url===pathToFileURL(process.argv[1]).href) {
  const {url}=await serve(Number(process.env.PORT||0))
  console.log('Local  '+url)
}
