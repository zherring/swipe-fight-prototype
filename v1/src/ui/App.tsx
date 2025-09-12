import React, { useEffect, useState } from 'react'
import { useGame } from '@/state/store'
import HUD from './HUD'
import Card from './Card'
import RingPreview from './RingPreview'
import Controls from './Controls'

export default function App(){
  const [wh, setWH] = useState({ w: window.innerWidth, h: window.innerHeight })
  useEffect(()=>{
    useGame.getState().init()
    const onResize = ()=> setWH({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', onResize)
    return ()=> window.removeEventListener('resize', onResize)
  }, [])
  return (
    <div style={{ width:'100%', height:'100%', position:'relative' }}>
      <RingPreview width={wh.w} height={wh.h} />
      <Card />
      <HUD />
      <Controls />
    </div>
  )
}
