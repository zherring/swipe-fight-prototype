import React from 'react'
import { useGesture } from '@use-gesture/react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useGame } from '@/state/store'

const GOLD = '#DF9B29', GRAY = '#404040'

export default function Card(){
  const { ring, idx, move, tap, mode, current, actions } = useGame(s=>({ ring:s.ring, idx:s.idx, move:s.move, tap:s.tap, mode:s.mode, current:s.current, actions:s.actions }))
  const node = ring[idx]
  const x = useMotionValue(0), y = useMotionValue(0), r = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 300, damping: 30 })
  const sy = useSpring(y, { stiffness: 300, damping: 30 })
  const sr = useSpring(r, { stiffness: 300, damping: 30 })

  const bind = useGesture({
    onDragEnd: ({ offset:[dx], velocity:[vx] }) => {
      if (actions<=0) { x.set(0); y.set(0); r.set(0); return }
      const should = Math.abs(dx) > 60 || Math.abs(vx) > 0.5
      if (should){
        const dir = dx > 0 ? 1 : -1
        sx.set(dir * 300); sr.set(dir * 15)
        setTimeout(()=>{ x.set(0); y.set(0); r.set(0); move(dir as 1|-1) }, 120)
      } else {
        x.set(0); y.set(0); r.set(0)
      }
    },
    onDrag: ({ offset:[dx,dy] }) => { x.set(dx); y.set(dy); r.set(dx/8) },
    onClick: ({ event }) => { event.preventDefault(); tap() }
  })

  const label = mode==='COMBAT' && current
    ? `Monster HP ${current.monsterHp}`
    : node?.type

  const styleByType: React.CSSProperties =
    node?.type==='MONSTER'
      ? { backgroundImage:'url(/assets/monsters.png)', backgroundSize:'2048px 2048px', backgroundPosition:'0 0', imageRendering:'pixelated' }
      : { backgroundColor: node?.type==='RESOURCE' ? GOLD : GRAY }

  return (
    <motion.div {...bind()} style={{
      position:'absolute', left:'50%', top:'50%', width:260, height:340,
      marginLeft:-130, marginTop:-170, borderRadius:16, border:'1px solid #2a4a2a',
      background:'#0b150b', touchAction:'none', x:sx, y:sy, rotate:sr,
      display:'grid', gridTemplateRows:'1fr auto', placeItems:'center', userSelect:'none'
    }}>
      <div style={{ width:224, height:224, borderRadius:8, ...styleByType }} />
      <div style={{ fontFamily:'MEKMono', color:'#b2ff59', paddingBottom:12 }}>{label} • Actions {actions}</div>
    </motion.div>
  )
}
