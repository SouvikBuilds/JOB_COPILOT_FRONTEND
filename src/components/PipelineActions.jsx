import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const PROGRESS = {
  fetch: 'Fetching jobs from company boards...',
  score: 'Scoring up to 20 jobs. This can take a minute or more.',
}

function Elapsed({ since }) {
  const [now, setNow] = useState(since)

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const seconds = Math.max(0, Math.floor((now - since) / 1000))
  return (
    <span aria-hidden="true" className="tabular-nums">
      {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
    </span>
  )
}

export default function PipelineActions({ pipeline, waiting }) {
  const { running, startedAt, result, fetchJobs, scoreJobs } = pipeline

  return (
    <section aria-label="Find and score jobs" className="card">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          {waiting === null ? (
            'Find new jobs, then score them against your resume.'
          ) : (
            <>
              <strong className="text-2xl text-ink tabular-nums">{waiting}</strong>{' '}
              {waiting === 1 ? 'job' : 'jobs'} waiting to be scored
            </>
          )}
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn" disabled={running !== null} onClick={fetchJobs}>
            Fetch new jobs
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={running !== null}
            onClick={scoreJobs}
          >
            Score new jobs
          </button>
        </div>
      </div>

      <div role="status" className="text-sm">
        {running && (
          <p className="mt-4 flex justify-between gap-4 border-t border-line pt-4">
            {PROGRESS[running]} <Elapsed since={startedAt} />
          </p>
        )}
        {result && (
          <p
            className={`mt-4 border-t border-line pt-4 font-medium ${result.isError ? 'text-danger' : ''}`}
          >
            {result.text}
            {result.needsResume && (
              <>
                {' '}
                <Link to="/resume" className="underline">
                  Upload resume
                </Link>
              </>
            )}
          </p>
        )}
      </div>
    </section>
  )
}
