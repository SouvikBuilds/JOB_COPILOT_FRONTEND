const getColor = (score) => {
  if (score >= 80) return 'var(--good)'
  if (score >= 50) return 'var(--fair)'
  return 'var(--low)'
}

// The ring fills up to the score
export default function ScoreBadge({ score }) {
  const color = getColor(score)

  return (
    <div
      role="img"
      aria-label={score == null ? 'Not scored' : `Score ${score} out of 100`}
      className="grid size-14 shrink-0 place-items-center rounded-full"
      style={{ background: `conic-gradient(${color} ${score ?? 0}%, var(--line) 0)` }}
    >
      <span
        className="grid size-11 place-items-center rounded-full bg-surface font-bold tabular-nums"
        style={{ color }}
      >
        {score ?? '–'}
      </span>
    </div>
  )
}
