import { create } from 'zustand'
import { GameState } from '@/types'
import { genRing } from '@/ring/gen'
import { get, set } from 'idb-keyval'

type Actions = {
  init: () => Promise<void>
  move: (dir: -1|1) => void
  tap: () => void
  reset: () => void
  setSpokes: (n:number) => void
}

const START_ACTIONS = 50
const KEY = 'ringswipe-graybox-pixi-v1'

export const useGame = create<GameState & Actions & { spokes:number }>((set, get) => ({
  seed: Math.random().toString(36).slice(2),
  idx: 0,
  ring: [],
  actions: START_ACTIONS,
  hp: 10,
  atk: 1,
  wood: 0,
  buildings: 0,
  mode: 'EXPLORE',
  current: undefined,
  version: 1,
  spokes: 24,

  async init(){
    const saved = await get(KEY) as (GameState & {spokes?:number}) | undefined
    if (saved){
      set({ ...saved, spokes: saved.spokes ?? 24 })
    } else {
      const s = get()
      set({ ring: genRing(s.seed, 256) })
      save()
    }
  },

  move(dir){
    const s = get()
    if (s.actions<=0 || s.mode!=='EXPLORE') return
    set({
      idx: (s.idx + dir + s.ring.length) % s.ring.length,
      actions: s.actions - 1
    })
    save()
  },

  tap(){
    const s = get()
    if (s.actions<=0) return
    const node = s.ring[s.idx]
    if (s.mode==='COMBAT'){
      const nextHp = (s.current?.monsterHp ?? 1) - s.atk
      if (nextHp <= 0){
        set({ mode:'EXPLORE', current: undefined, actions: s.actions - 1 })
      } else {
        set({ current: { monsterHp: nextHp }, actions: s.actions - 1 })
      }
      save(); return
    }
    if (node.type==='MONSTER'){
      set({ mode:'COMBAT', current: { monsterHp: (node.tier ?? 1) * 4 } })
      return
    }
    if (node.type==='RESOURCE'){
      set({ wood: s.wood + 1 + Math.floor(Math.random()*3), actions: s.actions - 1 })
      save(); return
    }
    // EMPTY => build
    set({ buildings: s.buildings + 1, actions: s.actions - 1 })
    save()
  },

  reset(){
    set({
      idx: 0, actions: START_ACTIONS, hp: 10, atk: 1, wood: 0, buildings: 0,
      mode: 'EXPLORE', current: undefined
    })
    save()
  },

  setSpokes(n:number){ set({ spokes: n }); save() },
}))

function save(){
  const s = useGame.getState()
  const keep: GameState & {spokes:number} = {
    seed: s.seed, idx: s.idx, ring: s.ring, actions: s.actions, hp: s.hp, atk: s.atk, wood: s.wood, buildings: s.buildings,
    mode: s.mode, current: s.current, version: 1, spokes: s.spokes
  }
  set(KEY, keep)
}
