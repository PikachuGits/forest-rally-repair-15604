// Absolute racing frames. Each entry is a press unless it describes an S hold.
const shifts={160:'D',480:'A',760:'D',1080:'A',1360:'D',1680:'A'}
const normal={...shifts,240:'Space',840:'Space'}
const base={end:1800,taps:normal}
export const cases={
  T1:{...base,shots:[58,112,127,212,240,303,840,1800]},
  T2:{taps:{...shifts,240:'Space',841:'Space'},end:1323,shots:[840,841,1323]},
  T3:{...base,taps:{...shifts,201:'Space',202:'Space',840:'Space'},shots:[202]},
  T4:{...base,taps:{...normal,1440:'Space'},shots:[1440]},
  T5:{end:360,taps:{...normal,359:'A'},shots:[360]},
  T6:{end:1860,taps:normal,stop:[1741,1800],shots:[1800,1860]},
  T7:{end:1860,taps:normal,stop:[1741,1801],shots:[1860]},
  T8:{end:127,taps:{},pause:30,shots:[127]},
  T9:{end:135,taps:{105:'Z',106:'AD'},stop:[107,114]},
  T10:{end:204,taps:{199:'D',200:'Space',201:'A Space',202:'D Space',203:'Space'},stop:[203,204]},
  T11:{end:803,taps:{...shifts,801:'Space',802:'Space'},shots:[802]},
  T12:{end:546,taps:{201:'D Space',360:'D',541:'A'},stop:[361,361],resumeAt:300},
  T13:{...base},
  T14:{end:540,taps:{360:'D',540:'A'},shots:[351,532]},
  T15:{end:244,taps:{160:'D',241:'Space',242:'Space'},stop:[241,242]},
  T16:{end:80,taps:{80:'D'},shots:[80]}
}
// Fixed acceptance anchors protect the spec itself against drift.
export const anchors={
  T1:{100:{hp:100},101:{hp:99},127:{hp:73},128:{hp:73},240:{hp:100,coins:1},401:{hp:99},425:{hp:75},839:{hp:48},840:{hp:83,coins:0},1800:{distance:1800,gates:9,hp:6,coins:0,mode:'finish'}},
  T2:{841:{hp:48,coins:1},1322:{hp:1},1323:{hp:0,mode:'flat'}},
  T3:{202:{hp:100,coins:1}},
  T4:{1440:{hp:31,coins:0}},
  T5:{359:{mode:'run'},360:{mode:'miss',gates:1}},
  T6:{1860:{distance:1800,mode:'finish'}},
  T7:{1860:{distance:1799,mode:'timeout'}},
  T8:{127:{hp:73}},
  T9:{106:{hp:94,lane:'L'},114:{distance:106,hp:94}},
  T10:{200:{hp:73,coins:2},201:{hp:73,coins:2},202:{hp:100,coins:1},204:{distance:202,hp:100,coins:1}},
  T11:{800:{hp:21},801:{hp:56,coins:1},802:{hp:56,coins:1}},
  T12:{201:{hp:100,coins:1},361:{distance:360,gates:2},541:{lane:'L',gates:3}},
  T14:{359:{lane:'L'},360:{lane:'R',gates:2},540:{lane:'L',gates:3}},
  T15:{240:{hp:73},241:{hp:100,coins:1,distance:240},242:{hp:100,coins:1,distance:240}},
  T16:{80:{lane:'R',mode:'miss',gates:0}}
}
export function schedule(spec) {
  const rows=[]
  function push(stage,action='',held=false,shot=''){
    const tokens=action==='AD'?['A','D']:action.split(' ').filter(Boolean)
    rows.push({stage,tokens,held,shot})
  }
  push('reset','R'); push('start','Enter')
  for(let frame=1;frame<=spec.end;frame++){
    const held=!!spec.stop&&frame>=spec.stop[0]&&frame<=spec.stop[1]
    push('race',spec.taps[frame],held,spec.shots?.includes(frame)?String(frame):'')
    if(frame===spec.resumeAt){
      push('pause','Esc');push('paused','A Space');push('resume','Esc')
    }
  }
  if(spec.pause){
    push('pause','Esc')
    for(let i=1;i<=spec.pause;i++)push('paused','',false,i===spec.pause?'paused':'')
  }
  if([1800,1860,360,1323,80].includes(spec.end))push('frozen','D Space')
  push('return','R',false,spec.pause?'reset':'')
  return rows
}
