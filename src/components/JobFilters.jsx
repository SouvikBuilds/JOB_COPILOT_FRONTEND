export default function JobFilters({ search, minScore, onSearch, onMinScore }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
      <label className="block text-sm font-medium">
        Search title or company
        <input
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="mt-1.5 block min-h-10 w-full rounded-lg border border-control bg-surface px-3 text-base font-normal"
        />
      </label>
      <label className="block text-sm font-medium">
        Minimum score: <span className="tabular-nums">{minScore}</span>
        <input
          type="range"
          min="0"
          max="100"
          step="5"
          value={minScore}
          onChange={(e) => onMinScore(Number(e.target.value))}
          className="mt-1.5 block h-10 w-full accent-accent"
        />
      </label>
    </div>
  )
}
