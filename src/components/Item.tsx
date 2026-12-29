import type { ReactNode } from 'react'
import type { Anchor, Item as ItemData } from '../game/types'

// Each object is drawn in a 100 x 100 box, then stretched to its size
const art: Record<string, ReactNode> = {
  painting: (<>
    <rect width={100} height={100} fill="#6b4226" />
    <rect x={9} y={12} width={82} height={76} fill="#cfe6f2" />
    <circle cx={72} cy={32} r={9} fill="#f4c542" />
    <polygon points="9,88 38,42 60,74 74,56 91,88" fill="#4f7d55" />
  </>),
  clock: (<>
    <circle cx={50} cy={50} r={50} fill="#3d3a45" />
    <circle cx={50} cy={50} r={40} fill="#fbf7ea" />
    <path d="M50 50V20 M50 50L70 62" stroke="#3d3a45" strokeWidth={6} strokeLinecap="round" />
  </>),
  wardrobe: (<>
    <polygon points="0,6 10,0 100,0 90,6" fill="#b07a4b" />
    <polygon points="90,6 100,0 100,90 90,96" fill="#5e3a22" />
    <rect y={6} width={90} height={90} fill="#8a572f" />
    <path d="M45 8V94" stroke="#5e3a22" strokeWidth={2} />
    <path d="M39 45V57 M51 45V57" stroke="#e8c57a" strokeWidth={3} />
    <path d="M6 96V100 M84 96V100" stroke="#3b2415" strokeWidth={6} />
  </>),
  bed: (<>
    <rect width={12} height={100} fill="#6b4226" />
    <rect x={92} y={30} width={8} height={70} fill="#6b4226" />
    <rect x={8} y={62} width={86} height={22} fill="#8a572f" />
    <rect x={10} y={40} width={84} height={26} rx={4} fill="#f6f1e7" />
    <rect x={14} y={24} width={22} height={24} rx={7} fill="#ffffff" />
    <path d="M40 38H94V72H40Z" fill="#4a69a8" />
  </>),
  pot: (<>
    <g fill="#3f7a46">
      <ellipse cx={30} cy={28} rx={26} ry={13} />
      <ellipse cx={70} cy={24} rx={28} ry={14} />
      <ellipse cx={50} cy={14} rx={18} ry={14} />
      <rect x={46} y={20} width={8} height={45} />
    </g>
    <polygon points="14,58 86,58 72,100 28,100" fill="#c4623f" />
    <rect x={10} y={55} width={80} height={10} fill="#d9744e" />
  </>),
  table: (<>
    <polygon points="14,0 86,0 100,18 0,18" fill="#d29a62" />
    <rect y={18} width={100} height={10} fill="#8a572f" />
    <path d="M9 28V100 M91 28V100" stroke="#6b4226" strokeWidth={9} />
    <path d="M22 18V72 M78 18V72" stroke="#5e3a22" strokeWidth={5} />
  </>),
  chair: (<>
    <rect x={8} width={16} height={58} rx={6} fill="#b5483d" />
    <polygon points="8,52 82,52 98,64 20,64" fill="#d65f50" />
    <rect x={20} y={64} width={78} height={8} fill="#8e342c" />
    <path d="M13 56V92 M25 72V100 M92 72V100" stroke="#5e3a22" strokeWidth={8} />
  </>),
  lamp: (<>
    <ellipse cx={50} cy={96} rx={36} ry={4} fill="#3d3a45" />
    <rect x={46} y={26} width={8} height={70} fill="#3d3a45" />
    <polygon points="22,0 78,0 100,30 0,30" fill="#f4c542" />
  </>),
}

export function Item({ item, anchor }: { item: ItemData; anchor: Anchor }) {
  const left = anchor.x - item.width / 2
  const top = anchor.y - item.height

  return (
    <g>
      {item.surface === 'floor' ? (
        <ellipse cx={anchor.x} cy={anchor.y} rx={item.width * 0.6} ry={9} fill="#000" opacity={0.22} />
      ) : item.id === 'clock' ? (
        <circle cx={anchor.x + 6} cy={top + item.height / 2 + 6} r={item.width / 2} fill="#000" opacity={0.2} />
      ) : (
        <rect x={left + 7} y={top + 7} width={item.width} height={item.height} fill="#000" opacity={0.2} />
      )}
      <g transform={`translate(${left} ${top}) scale(${item.width / 100} ${item.height / 100})`}>
        {art[item.id]}
      </g>
    </g>
  )
}
