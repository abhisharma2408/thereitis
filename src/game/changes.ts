import type { Item, Room } from './types'

export interface Change {
  itemId: string
  toAnchorId: string
}

export interface Box {
  x: number
  y: number
  width: number
  height: number
}

export function generateChanges(room: Room, count = 2): Change[] {
  const taken = new Set(room.items.map((i) => i.anchorId))
  const changes: Change[] = []
  const shuffled = room.items.filter((i) => i.movable).sort(() => Math.random() - 0.5)

  for (const item of shuffled) {
    if (changes.length === count) break
    const free = room.anchors.filter(
      (a) => a.surface === item.surface && a.size === item.size && !taken.has(a.id),
    )
    if (free.length === 0) continue
    const to = free[Math.floor(Math.random() * free.length)]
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

// Old position and new position
export function boxesFor(room: Room, change: Change): Box[] {
  const item = room.items.find((i) => i.id === change.itemId)!
  return [item.anchorId, change.toAnchorId].flatMap((id) => {
    const a = room.anchors.find((anchor) => anchor.id === id)
    return a
      ? [{ x: a.x - item.width / 2, y: a.y - item.height, width: item.width, height: item.height }]
      : []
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
