export function Scenery({ outdoor, back, floor }: { outdoor: boolean; back: string; floor: string }) {
  return (
    <g>
      <rect width={800} height={600} fill={back} />
      {outdoor ? (
        <>
          <ellipse cx={180} cy={290} rx={320} ry={80} fill={floor} opacity={0.6} />
          <ellipse cx={640} cy={300} rx={300} ry={70} fill={floor} opacity={0.8} />
          <rect y={290} width={800} height={310} fill={floor} />
        </>
      ) : (
        <>
          <polygon points="50,270 750,270 800,330 800,600 0,600 0,330" fill={floor} />
          <path d="M0 330L50 270H750L800 330 M50 0V270 M750 0V270" fill="none" stroke="#f1ece0" strokeWidth={7} />
          {[-250, 0, 200, 400, 600, 800, 1050].map((x) => (
            <line key={x} x1={400 + (x - 400) * 0.5} y1={270} x2={x} y2={600} stroke="#000" opacity={0.15} strokeWidth={3} />
          ))}
        </>
      )}
    </g>
  )
}
