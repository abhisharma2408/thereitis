export function Hearts({ lives }: { lives: number }) {
  return (
    <div role="img" aria-label={`${lives} of 3 lives left`}>
      {[0, 1, 2].map((i) => (
        <svg key={i} viewBox="0 0 24 22" width={34} height={32} style={{ margin: '0 3px' }}>
          <path
            d="M12 20C5 15 2 11.5 2 7.5A5 5 0 0 1 12 5a5 5 0 0 1 10 2.5C22 11.5 19 15 12 20Z"
            fill={i < lives ? '#e5383b' : 'transparent'}
            stroke={i < lives ? '#e5383b' : '#8d8799'}
            strokeWidth={2}
          />
        </svg>
      ))}
    </div>
  )
}
