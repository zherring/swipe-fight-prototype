import React from 'react'
import { useGame } from '@/state/store'

export default function Controls(){
  const { reset, mode } = useGame(s=>({ reset:s.reset, mode:s.mode }))
  return (
    <div style={{ position:'absolute', bottom:12, left:0, right:0, display:'flex', justifyContent:'center', gap:12 }}>
      <button onClick={reset} style={btn}>Reset</button>
      {mode==='COMBAT' && <span style={{ color:'#88aa88', fontFamily:'MEKMono', alignSelf:'center' }}>Tap to attack (costs 1)</span>}
    </div>
  )
}
const btn: React.CSSProperties = {
  padding:'10px 14px', background:'#141414', color:'#b2ff59', border:'1px solid #2a4a2a', borderRadius:8, fontFamily:'MEKMono'
}
