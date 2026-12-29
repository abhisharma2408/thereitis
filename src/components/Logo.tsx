interface LogoProps {
  onClick?: () => void
}

export function Logo({ onClick }: LogoProps) {
  return (
    <button
      type="button"
      className="logo"
      onClick={onClick}
      aria-label="There It Is — home"
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="logo-mark"
      >
        <rect x="1.5" y="1.5" width="37" height="37" rx="10" fill="#3d3752" stroke="#f4c542" strokeWidth="2" />
        {/* Old spot (dashed ghost square) */}
        <rect
          x="7"
          y="7"
          width="11"
          height="11"
          rx="3"
          stroke="#f4f0fa"
          strokeOpacity="0.6"
          strokeWidth="1.75"
          strokeDasharray="3 2.5"
        />
        {/* Curved move arrow from old spot to new spot */}
        <path
          d="M 19.5 11.5 Q 27 11.5 26.5 18"
          stroke="#f4c542"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 24 16.5 L 26.5 19.5 L 29.2 16.5"
          stroke="#f4c542"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* New spot (spotted target inside magnifying glass) */}
        <circle cx="23.5" cy="26.5" r="7.5" fill="#2e2a3b" stroke="#f4c542" strokeWidth="2.25" />
        <circle cx="23.5" cy="26.5" r="3" fill="#f4c542" />
        <line x1="29" y1="32" x2="34" y2="36.5" stroke="#f4c542" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="logo-text">
        There It <span className="logo-accent">Is</span>
      </span>
    </button>
  )
}
