import React from 'react'
import { useGame } from '@/state/store'

export default function HUD(){
  const s = useGame()
  return (
    <div style={{ position:'absolute', top:8, left:8, right:8,
      display:'flex', justifyContent:'space-between', fontFamily:'MEKMono', color:'#b2ff59' }}>
      <div>Actions: {s.actions}</div>
      <div>HP: {s.hp} • ATK: {s.atk}</div>
      <div>Wood: {s.wood} • Builds: {s.buildings}</div>
      <Spokes />
    </div>
  )
}

function Spokes(){
  const { spokes, setSpokes } = useGame(s=>({ spokes:s.spokes, setSpokes: s.setSpokes }))
  return (
    <label style={{ fontSize:12 }}>
      Ring nodes: 
      <input style={{ marginLeft:6 }} type="range" min={8} max={48} step={2} value={spokes}
        onChange={e=>setSpokes(parseInt(e.target.value))}/>
    </label>
  )
}
