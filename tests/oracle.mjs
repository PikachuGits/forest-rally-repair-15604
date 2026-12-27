// Independent ledger. No import from either game. Integrate distance intervals,
// then derive durability from all previous repairs and total dirt traversed.
const intervals=[[101,127],[401,425],[701,727],[1001,1025],[1301,1327],[1601,1625]]
const checkpoints=[80,360,540,680,960,1140,1280,1560,1740]
const lanes='LRLLRLLRL'
const zones=[[201,240],[801,840],[1401,1440]]
function dirt(d){
  return intervals.reduce((n,[a,b])=>n+Math.max(0,Math.min(d,b)-a+1),0)
}
export function expected(schedule){
  let s,brakes,credits
  return schedule.map(({stage,tokens,held})=>{
    const keys=Object.fromEntries(tokens.filter(t=>t!=='Z').map(k=>[k,true]))
    if(held)keys.S=true
    if(stage==='reset'||stage==='return'){
      brakes=0;credits=[]
      s={frame:0,distance:0,lane:'L',hp:100,coins:2,gates:0,mode:'ready',repairedLap:0}
    } else if(stage==='start'||stage==='resume')s.mode='run'
    else if(stage==='pause')s.mode='paused'
    else if(stage==='race'){
      if(s.mode!=='run')throw new Error('Fixture extends past expected result')
      s.frame++
      if(held)brakes++
      s.distance=s.frame-brakes
      if(keys.A!==keys.D)s.lane=keys.A?'L':'R'
      if(s.distance===checkpoints[s.gates]){
        if(lanes[s.gates]===s.lane)s.gates++
        else s.mode='miss'
      }
      s.hp=100-dirt(s.distance)+credits.reduce((v,r)=>v+r.points,0)
      if(s.hp===0)s.mode='flat'
      const id=zones.findIndex(([a,b])=>a<=s.distance&&s.distance<=b)+1
      if(keys.Space&&s.lane==='R'&&id>0&&s.hp<100&&credits.length<2&&!credits.some(c=>c.id===id)){
        const points=Math.min(100-s.hp,35)
        credits.push({id,points})
        s.hp+=points
        s.coins=2-credits.length
        s.repairedLap=id
      }
      if(s.distance===1800&&s.gates===9)s.mode='finish'
      if(s.mode==='run'&&s.frame===1860)s.mode='timeout'
    }
    return {keys,state:{...s}}
  })
}
