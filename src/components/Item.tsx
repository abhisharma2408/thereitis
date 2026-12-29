import type { Anchor, Item as ItemData } from '../game/types'

const shapes: Record<string, string> = {
  painting: 'M0 0H100V100H0Z M10 12H90V88H10Z M10 88L40 45L60 70L72 55L90 88',
  clock: 'M50 0A50 50 0 1 1 49.9 0Z M50 50V18 M50 50L72 62',
  wardrobe: 'M0 0H100V94H0Z M50 0V94 M42 45V55 M58 45V55 M8 94V100 M92 94V100',
  bed: 'M0 0V100 M0 50H100V80H0 M100 35V100 M6 50V32H30V50',
  pot: 'M20 60H80L70 100H30Z M50 60V20 M50 40L22 18 M50 32L78 8',
  table: 'M0 0H100V15H0Z M10 15V100 M90 15V100',
  chair: 'M10 0V100 M10 55H90V100',
  lamp: 'M25 0H75L100 30H0Z M50 30V96 M15 100H85',
}

export function Item({ item, anchor }: { item: ItemData; anchor: Anchor }) {
  const left = anchor.x - item.width / 2
  const top = anchor.y - item.height

  return (
    <g transform={`translate(${left} ${top}) scale(${item.width / 100} ${item.height / 100})`}>
      <title>{item.name}</title>
      <path d={shapes[item.id]} fill="none" stroke="#222" strokeWidth={3} vectorEffect="non-scaling-stroke" />
    </g>
  )
}
