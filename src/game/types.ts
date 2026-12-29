export type Surface = 'wall' | 'floor'
export type Size = 'small' | 'large'

export interface Anchor {
  id: string
  surface: Surface
  size: Size
  x: number
  y: number
}

export interface Item {
  id: string
  name: string
  surface: Surface
  size: Size
  width: number
  height: number
  anchorId: string
  movable: boolean
}

export interface Room {
  width: number
  height: number
  floorY: number
  anchors: Anchor[]
  items: Item[]
}
