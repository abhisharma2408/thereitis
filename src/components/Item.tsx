import type { Anchor, Item as ItemData } from '../game/types'

export function Item({ item, anchor }: { item: ItemData; anchor: Anchor }) {
  return (
    <g style={{ userSelect: 'none' }}>
      {item.surface === 'ground' && (
        <ellipse cx={anchor.x} cy={anchor.y - 4} rx={item.size * 0.5} ry={8} fill="#000" opacity={0.2} />
      )}
      <text x={anchor.x} y={anchor.y - item.size * 0.08} fontSize={item.size} textAnchor="middle">
        {item.icon}
      </text>
    </g>
  )
}
