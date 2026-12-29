import type { Room as RoomData } from '../game/types'
import { Item } from './Item'

export function Room({ room }: { room: RoomData }) {
  return (
    <svg
      viewBox={`0 0 ${room.width} ${room.height}`}
      style={{ width: '100%', maxWidth: room.width, background: '#faf7f0' }}
    >
      <line x1={0} y1={room.floorY} x2={room.width} y2={room.floorY} stroke="#999" />
      {room.items.map((item) => {
        const anchor = room.anchors.find((a) => a.id === item.anchorId)
        return anchor ? <Item key={item.id} item={item} anchor={anchor} /> : null
      })}
    </svg>
  )
}
