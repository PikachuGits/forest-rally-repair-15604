import { spawnSync } from 'node:child_process'
import { readFile,writeFile,mkdtemp,rm,mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { folder,assert } from './common.mjs'
const temp=await mkdtemp(join(tmpdir(),'canopy-'))
try {
  const good=await readFile(new URL('../solution/dist/rules.js',import.meta.url),'utf8')
  const bad=good.replace('m <= course.pit[1]','m <= course.pit[1] + 1')
  assert(good!==bad,'Mutation was not applied')
  const target=join(temp,'rules.js')
  await writeFile(target,bad)
  const dir=folder('mutation')
  await mkdir(dir,{recursive:true})
  await rm(dir+'summary.json',{force:true})
  const p=spawnSync(process.execPath,[fileURLToPath(new URL('judge.mjs',import.meta.url))],{
    env:{...process.env,TARGET:target,CASE:'T2',CHECK_DIR:'mutation'},encoding:'utf8'})
  const report=JSON.parse(await readFile(dir+'summary.json','utf8'))
  const diff=report.firstDifference
  const caught=p.status===1&&!report.ok&&diff?.id==='T2'&&diff.frame===841&&diff.field==='hp'&&diff.expected===48&&diff.actual===83&&diff.actualRow.state.coins===0&&diff.expectedRow.state.coins===1
  const proof={change:'right lane end 240 -> 241',judgeExit:p.status,caught,diff}
  await writeFile(dir+'proof.json',JSON.stringify(proof,null,2)+'\n')
  console.log(JSON.stringify(proof))
  assert(caught,'Unexpected mutation result')
}finally{await rm(temp,{recursive:true,force:true})}
