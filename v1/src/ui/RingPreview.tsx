import React, { useMemo } from 'react'
import { Stage, Container, Graphics } from '@pixi/react'
import { useGame } from '@/state/store'

const COLORS = {
  MONSTER: 0x8BC34A, // green
  RESOURCE: 0xDF9B29, // gold
  EMPTY: 0x404040 // gray
}

export default function RingPreview({ width, height }: { width:number; height:number }){
  const { ring, idx, spokes } = useGame(s=>({ ring:s.ring, idx:s.idx, spokes: s.spokes }))
  const nodes = useMemo(()=>{
    if (!ring || ring.length === 0) return []
    const N = ring.length
    const half = Math.floor(spokes/2)
    const res: { type: keyof typeof COLORS; a:number }[] = []
    for (let j=-half;j<=half;j++){
      const k = (idx + j + N) % N
      const node = ring[k]
      const a = (j / (half+1)) * Math.PI * 1.6 // arc span
      res.push({ type: node.type as any, a })
    }
    return res
  }, [ring, idx, spokes])

  const cx = width/2, cy = height/2
  const R = Math.min(width, height) * 0.35

  return (
    <Stage width={width} height={height} options={{ backgroundAlpha: 0 }}>
      <Container x={cx} y={cy}>
        <Graphics draw={g=>{
          g.clear()
          g.lineStyle(1, 0x233323, 1)
          g.drawCircle(0,0,R)
          const w = 16, h = 12
          nodes.forEach(n=>{
            const x = Math.cos(n.a - Math.PI/2) * R
            const y = Math.sin(n.a - Math.PI/2) * R
            g.beginFill(COLORS[n.type])
            g.drawRoundedRect(x - w/2, y - h/2, w, h, 3)
            g.endFill()
          })
        }} />
      </Container>
    </Stage>
  )
}
