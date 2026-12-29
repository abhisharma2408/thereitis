export interface Level {
  name: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  moves: number
  seconds: number
  outdoor: boolean
  back: string
  floor: string
  high: string
  ground: string
}

const easy = { difficulty: 'Easy', moves: 2, seconds: 10 } as const
const medium = { difficulty: 'Medium', moves: 3, seconds: 12 } as const
const hard = { difficulty: 'Hard', moves: 3, seconds: 15 } as const

export const levels: Level[] = [
  { ...easy, name: 'Bedroom', outdoor: false, back: '#9db5a5', floor: '#b98457', high: '🖼️ 🕰️', ground: '🛏️ 🪑 🪴 🧸' },
  { ...easy, name: 'Park', outdoor: true, back: '#aedcf2', floor: '#7cbf5e', high: '☀️ 🪁', ground: '🌳 ⛲ 🐕 🚲' },
  { ...easy, name: 'Backyard', outdoor: true, back: '#cfe8f5', floor: '#8fbf62', high: '☁️ 🦋', ground: '🏡 🌻 🐈 ⚽' },
  { ...medium, name: 'Classroom', outdoor: false, back: '#e8d9a8', floor: '#a9856a', high: '🕰️ 🗺️ 📐', ground: '🪑 🎒 📚 🌍 🗑️ ✏️' },
  { ...medium, name: 'Living room', outdoor: false, back: '#c9a9a6', floor: '#8c6248', high: '🖼️ 🕰️ 🪞', ground: '🛋️ 📺 🪴 🎸 🐈 📦' },
  { ...medium, name: 'Kitchen', outdoor: false, back: '#bcd9d5', floor: '#c9b79c', high: '🕰️ 🍳 🧄', ground: '🪑 🧺 🍎 🫖 🧹 🥖' },
  { ...medium, name: 'Beach', outdoor: true, back: '#9fd8ef', floor: '#ecd59a', high: '☀️ 🪁 ☁️', ground: '🌴 ⛱️ 🦀 🏐 🐚 ⛵' },
  { ...hard, name: 'Library', outdoor: false, back: '#8d7b9c', floor: '#7a533b', high: '🖼️ 🕰️ 🗺️ 🕯️', ground: '📚 🪑 🌍 🪴 🔭 🐈 📜 🎻' },
  { ...hard, moves: 4, name: 'Playground', outdoor: true, back: '#b9e2f5', floor: '#d9b27c', high: '☀️ 🎈 🐦 ☁️', ground: '🛝 🌳 🚲 ⚽ 🛴 🪣 🐕 🧸 🥁' },
  { ...hard, moves: 4, name: 'Campsite', outdoor: true, back: '#40507a', floor: '#4f7a4a', high: '🌙 ⭐ 🦉 ☁️', ground: '⛺ 🔥 🌲 🎒 🔦 🎸 🛶 🧺 🦊' },
]
