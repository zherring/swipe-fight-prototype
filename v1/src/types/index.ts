export type NodeType = 'MONSTER' | 'RESOURCE' | 'EMPTY'

export type Node = {
  id: number
  type: NodeType
  tier?: 1|2|3
}

export type Mode = 'EXPLORE' | 'COMBAT' | 'DEAD'

export type GameState = {
  seed: string
  idx: number
  ring: Node[]
  actions: number
  hp: number
  atk: number
  wood: number
  buildings: number
  mode: Mode
  current?: { monsterHp: number }
  version: 1
}
