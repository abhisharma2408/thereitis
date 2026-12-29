import type { MouseEvent } from 'react'
import type { Box } from '../game/changes'
import type { Item as ItemData, Room as RoomData } from '../game/types'
import { Item } from './Item'
import { Scenery } from './Scenery'

interface Props {
  room: RoomData
  items: ItemData[]
  marks: (Box & { color: string })[]
  onPick: (x: number, y: number) => void
}

export function Room({ room, items, marks, onPick }: Props) {
  function handleClick(e: MouseEvent<SVGSVGElement>) {
    const matrix = e.currentTarget.getScreenCTM()
    if (!matrix) return
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse())
    onPick(p.x, p.y)
  }

  // Draw back to front so nearer objects overlap farther ones
  const placed = items
    .map((item) => ({ item, anchor: room.anchors.find((a) => a.id === item.anchorId)! }))
    .sort((a, b) => a.anchor.y - b.anchor.y)

  return (
    <svg
      viewBox={`0 0 ${room.width} ${room.height}`}
      style={{ display: 'block', width: '100%', maxWidth: room.width, margin: '0 auto', borderRadius: 12 }}
      onClick={handleClick}
    >
      <Scenery />
      {placed.map(({ item, anchor }) => (
        <Item key={item.id} item={item} anchor={anchor} />
      ))}
      {marks.map(({ color, ...box }, i) => (
        <rect key={i} {...box} fill="none" stroke={color} strokeWidth={5} />
      ))}
    </svg>
  )
}
