import { STATUSES } from '../statuses.js'

export default function StatusTabs({ status, onChange }) {
  return (
    <div
      role="group"
      aria-label="Job status"
      className="grid grid-cols-4 gap-1 rounded-xl border border-line bg-surface p-1"
    >
      {STATUSES.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          aria-pressed={status === value}
          onClick={() => onChange(value)}
          className={`min-h-10 rounded-lg text-sm font-semibold transition-colors ${
            status === value ? 'bg-accent text-on-accent' : 'text-muted hover:text-ink'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
