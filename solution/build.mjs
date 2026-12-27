import { copyFile } from 'node:fs/promises'
for (const f of ['index.html','style.css']) await copyFile(f, 'dist/'+f)
await copyFile('node_modules/playcanvas/build/playcanvas.min.mjs','dist/playcanvas.mjs')
await copyFile('node_modules/playcanvas/LICENSE','dist/PLAYCANVAS-LICENSE.txt')
await copyFile('LICENSE','dist/LICENSE.txt')
console.log('Built dist/index.html · PlayCanvas 2.5.0')
