import type { Level } from '../data/levels'
import type { Anchor, Item, Room, Surface } from './types'

export interface Change { itemId: string; toAnchorId: string }
export interface Box { x: number; y: number; width: number; height: number }

const big = '🛏️ 🌳 🏡 ⛲ 🛋️ 🌴 ⛱️ 🛝 ⛺ 🌲'.split(' ')

function shuffle<T>(list: T[]): T[] {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function buildRoom(level: Level): Room {
  // 6 columns: one high row and two ground rows, so objects never overlap
  const row = (surface: Surface, y: number): Anchor[] =>
    [0, 1, 2, 3, 4, 5].map((i) => ({ id: `${surface}-${y}-${i}`, surface, x: 70 + i * 132, y }))
  const anchors = [...row('high', 170), ...row('ground', 380), ...row('ground', 550)]

  const place = (icons: string, surface: Surface): Item[] => {
    const spots = shuffle(anchors.filter((a) => a.surface === surface))
    return icons.split(' ').map((icon, i) => ({
      id: `${surface}-${i}`,
      icon,
      surface,
      size: surface === 'high' ? 75 : big.includes(icon) ? 110 : 75,
      anchorId: spots[i].id,
    }))
  }
  return { anchors, items: [...place(level.high, 'high'), ...place(level.ground, 'ground')] }
}

export function generateChanges(room: Room, count: number): Change[] {
  const taken = new Set(room.items.map((i) => i.anchorId))
  const changes: Change[] = []
  for (const item of shuffle(room.items)) {
    if (changes.length === count) break
    const to = shuffle(room.anchors).find((a) => a.surface === item.surface && !taken.has(a.id))
    if (!to) continue
    taken.add(to.id)
    changes.push({ itemId: item.id, toAnchorId: to.id })
  }
  return changes
}

export function applyChanges(room: Room, changes: Change[]): Item[] {
  return room.items.map((item) => {
    const change = changes.find((c) => c.itemId === item.id)
    return change ? { ...item, anchorId: change.toAnchorId } : item
  })
}

export function boxesFor(room: Room, change: Change): Box[] {
  const item = room.items.find((i) => i.id === change.itemId)!
  return [item.anchorId, change.toAnchorId].map((id) => {
    const a = room.anchors.find((anchor) => anchor.id === id)!
    return { x: a.x - item.size / 2, y: a.y - item.size, width: item.size, height: item.size }
  })
}

export function hitTest(room: Room, changes: Change[], x: number, y: number): string | null {
  const hit = changes.find((c) =>
    boxesFor(room, c).some(
      (b) => x >= b.x - 10 && x <= b.x + b.width + 10 && y >= b.y - 10 && y <= b.y + b.height + 10,
    ),
  )
  return hit ? hit.itemId : null
}
