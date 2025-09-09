import { Node } from '@/types'
import { mulberry32, seedFromString } from '@/rng'

export function genRing(seed: string, N=256): Node[] {
  const r = mulberry32(seedFromString(seed))
  const out: Node[] = []
  for (let i=0;i<N;i++){
    const x = r()
    let type: Node['type']
    if (x < 0.45) type = 'MONSTER'
    else if (x < 0.75) type = 'RESOURCE'
    else type = 'EMPTY'
    const tier = (Math.floor(r()*3)+1) as 1|2|3
    out.push({ id:i, type, tier })
  }
  // avoid >3 monsters streak
  for (let i=0;i<N;i++){
    const a=out[i], b=out[(i+1)%N], c=out[(i+2)%N], d=out[(i+3)%N]
    if (a.type==='MONSTER' && b.type==='MONSTER' && c.type==='MONSTER' && d.type==='MONSTER'){
      out[(i+1)%N].type = 'RESOURCE'
    }
  }
  return out
}
