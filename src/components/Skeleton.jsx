export default function Skeleton({ label, count = 3 }) {
  return (
    <div role="status" className="space-y-4">
      <span className="sr-only">{label}</span>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="card motion-safe:animate-pulse">
          <div className="h-5 w-2/3 rounded bg-line" />
          <div className="mt-3 h-4 w-1/3 rounded bg-line" />
          <div className="mt-6 h-4 w-full rounded bg-line" />
        </div>
      ))}
    </div>
  )
}
