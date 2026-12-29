import type { MouseEvent } from 'react'
import type { Box } from '../game/changes'
import type { Anchor, Item as ItemData, Room as RoomData } from '../game/types'
import { Item } from './Item'

interface Scene {
  outdoor?: boolean
  back: string
  floor: string
}

export interface MoveMark {
  item: ItemData
  from: Box
  to: Box
  fromAnchor: Anchor
  color: string
}

interface RoomProps {
  room: RoomData
  scene: Scene
  items: ItemData[]
  marks: MoveMark[]
  onPick: (x: number, y: number) => void
}

const WIDTH = 820
const HEIGHT = 600
const FLOOR_Y = 260

function boxEdgePoint(box: Box, towardX: number, towardY: number) {
  const bx = box.x + box.width / 2
  const by = box.y + box.height / 2
  const vx = towardX - bx
  const vy = towardY - by
  if (vx === 0 && vy === 0) return { x: bx, y: by }
  const hw = box.width / 2 + 4
  const hh = box.height / 2 + 4
  const tx = vx === 0 ? Infinity : hw / Math.abs(vx)
  const ty = vy === 0 ? Infinity : hh / Math.abs(vy)
  const t = Math.min(tx, ty)
  return { x: bx + vx * t, y: by + vy * t }
}

function arrowPath(from: Box, to: Box) {
  const x1 = from.x + from.width / 2
  const y1 = from.y + from.height / 2
  const x2 = to.x + to.width / 2
  const y2 = to.y + to.height / 2
  const dx = x2 - x1
  const dy = y2 - y1
  const dist = Math.hypot(dx, dy)
  if (dist === 0) return ''

  let nx = -dy / dist
  let ny = dx / dist
  if (Math.abs(dy) < Math.abs(dx) * 0.5 && ny > 0) {
    nx = -nx
    ny = -ny
  }

  const bend = Math.min(110, Math.max(36, dist * 0.28))
  const cx = Math.max(24, Math.min(WIDTH - 24, (x1 + x2) / 2 + nx * bend))
  const cy = Math.max(20, Math.min(HEIGHT - 20, (y1 + y2) / 2 + ny * bend))

  const start = boxEdgePoint(from, cx, cy)
  const end = boxEdgePoint(to, cx, cy)
  return `M ${start.x} ${start.y} Q ${cx} ${cy} ${end.x} ${end.y}`
}

export function Room({ room, scene, items, marks, onPick }: RoomProps) {
  const markColors = [...new Set(marks.map((m) => m.color))]

  function handleClick(e: MouseEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * WIDTH
    const y = ((e.clientY - rect.top) / rect.height) * HEIGHT
    onPick(x, y)
  }

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      onClick={handleClick}
      style={{
        display: 'block',
        width: '100%',
        maxWidth: WIDTH,
        margin: '0 auto',
        borderRadius: 12,
        cursor: 'pointer',
        background: scene.back,
      }}
    >
      <defs>
        {markColors.map((color) => (
          <marker
            key={color}
            id={`arrow-${color}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill={color} />
          </marker>
        ))}
      </defs>

      {/* Floor / ground */}
      <rect x={0} y={FLOOR_Y} width={WIDTH} height={HEIGHT - FLOOR_Y} fill={scene.floor} />
      <line x1={0} y1={FLOOR_Y} x2={WIDTH} y2={FLOOR_Y} stroke="rgba(0,0,0,0.15)" strokeWidth={2} />

      {/* Ghost items at original positions */}
      {marks.map((m) => (
        <g key={`ghost-${m.item.id}`} opacity={0.35} style={{ pointerEvents: 'none' }}>
          <Item item={m.item} anchor={m.fromAnchor} />
        </g>
      ))}

      {/* Items */}
      {items.map((item) => {
        const anchor = room.anchors.find((a) => a.id === item.anchorId)
        return anchor ? <Item key={item.id} item={item} anchor={anchor} /> : null
      })}

      {/* Found / missed marks */}
      {marks.map((m) => {
        const d = arrowPath(m.from, m.to)
        return (
          <g key={`mark-${m.item.id}`} style={{ pointerEvents: 'none' }}>
            <rect
              x={m.from.x}
              y={m.from.y}
              width={m.from.width}
              height={m.from.height}
              fill="none"
              stroke={m.color}
              strokeWidth={3}
              strokeDasharray="8 5"
              opacity={0.85}
              rx={8}
            />
            <rect
              x={m.to.x}
              y={m.to.y}
              width={m.to.width}
              height={m.to.height}
              fill="none"
              stroke={m.color}
              strokeWidth={4}
              rx={8}
            />
            {d && (
              <path
                d={d}
                fill="none"
                stroke={m.color}
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="7 5"
                markerEnd={`url(#arrow-${m.color})`}
              />
            )}
          </g>
        )
      })}
    </svg>
  )
}
