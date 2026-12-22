import ScoreBadge from './ScoreBadge.jsx'

// Some job boards double-encode these, so they reach us as visible text
const cleanText = (text) => text.replaceAll('&nbsp;', ' ').replaceAll('&amp;', '&')

export default function JobCard({ job, status, updating, error, onStatus }) {
  return (
    <li className="card">
      <div className="flex items-start gap-4">
        <ScoreBadge score={job.score} />
        <div className="min-w-0 flex-1">
          <h2 className="text-lg leading-snug font-bold break-words">{job.title}</h2>
          <p className="mt-1 text-sm text-muted">
            <span className="font-semibold text-ink">{job.company}</span>
            {' · '}
            {job.location || 'Location not listed'}
            {' · '}
            <span className="capitalize">{job.platform}</span>
          </p>
        </div>
      </div>

      {job.reason && <p className="mt-4 max-w-prose leading-relaxed">{job.reason}</p>}

      <details className="group mt-3">
        <summary className="w-fit rounded text-sm font-semibold text-accent">
          <span className="group-open:hidden">Show details</span>
          <span className="hidden group-open:inline">Hide details</span>
        </summary>
        <p className="mt-3 max-w-prose text-sm leading-relaxed break-words whitespace-pre-line text-muted">
          {job.description ? cleanText(job.description) : 'No description provided.'}
        </p>
      </details>

      {error && (
        <p role="alert" className="mt-4 text-sm font-medium text-danger">
          Could not update this job: {error}
        </p>
      )}

      {status === 'scored' && (
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-primary"
            disabled={updating}
            onClick={() => onStatus(job, 'approved')}
          >
            Approve
          </button>
          <button
            type="button"
            className="btn"
            disabled={updating}
            onClick={() => onStatus(job, 'rejected')}
          >
            Reject
          </button>
        </div>
      )}

      {status === 'approved' && (
        <div className="mt-5 flex flex-wrap gap-2">
          <a href={job.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Open application
          </a>
          <button
            type="button"
            className="btn"
            disabled={updating}
            onClick={() => onStatus(job, 'applied')}
          >
            Mark as applied
          </button>
        </div>
      )}
    </li>
  )
}
