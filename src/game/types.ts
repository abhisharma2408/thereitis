export type Surface = 'high' | 'ground'
export interface Anchor { id: string; surface: Surface; x: number; y: number }
export interface Item { id: string; icon: string; surface: Surface; size: number; anchorId: string }
export interface Room { anchors: Anchor[]; items: Item[] }
