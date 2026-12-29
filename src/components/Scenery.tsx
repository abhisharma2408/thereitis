export function Scenery() {
  return (
    <g>
      <rect width={800} height={600} fill="#9db5a5" />
      <polygon points="0,0 55,35 55,380 0,440" fill="#7f998a" />
      <polygon points="800,0 745,35 745,380 800,440" fill="#88a293" />
      <polygon points="0,0 800,0 745,35 55,35" fill="#e9e4d8" />
      <polygon points="55,380 745,380 800,440 800,600 0,600 0,440" fill="#b98457" />
      {[-400, -250, -100, 50, 200, 350, 500, 650, 800, 950, 1100].map((x) => (
        <line key={x} x1={400 + (x - 400) * 0.45} y1={380} x2={x} y2={600} stroke="#96663f" strokeWidth={2} />
      ))}
      <path d="M0 440L55 380H745L800 440" fill="none" stroke="#f1ece0" strokeWidth={8} />
      <rect x={508} y={60} width={70} height={120} fill="#bfe0ee" stroke="#f1ece0" strokeWidth={7} />
      <path d="M543 60V180 M508 120H578" stroke="#f1ece0" strokeWidth={4} />
      <polygon points="230,465 570,465 630,545 170,545" fill="#8e3f4d" stroke="#d9b26f" strokeWidth={6} />
    </g>
  )
}
