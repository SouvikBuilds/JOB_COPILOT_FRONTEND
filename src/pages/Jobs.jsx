import { useEffect, useState } from 'react'
import { useOutletContext, useSearchParams } from 'react-router-dom'
import { getErrorMessage } from '../api/client.js'
import { getJobs, updateJobStatus } from '../api/jobs.js'
import JobCard from '../components/JobCard.jsx'
import JobFilters from '../components/JobFilters.jsx'
import Message from '../components/Message.jsx'
import PipelineActions from '../components/PipelineActions.jsx'
import Skeleton from '../components/Skeleton.jsx'
import StatusTabs from '../components/StatusTabs.jsx'
import { STATUSES } from '../statuses.js'

const EMPTY_HINTS = {
  scored: 'Fetch new jobs, then score them to see your matches here.',
  approved: 'Approve a job in the Scored tab and it will show up here.',
  rejected: 'Jobs you reject will show up here.',
  applied: 'Mark an approved job as applied to keep track of it here.',
}

export default function Jobs() {
  const pipeline = useOutletContext()
  const { runCount } = pipeline
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = searchParams.get('status')
  const status = STATUSES.some(({ value }) => value === requested) ? requested : 'scored'

  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)
  const [waiting, setWaiting] = useState(null)
  const [updatingIds, setUpdatingIds] = useState([])
  const [updateErrors, setUpdateErrors] = useState({})
  const [announcement, setAnnouncement] = useState('')
  const [search, setSearch] = useState('')
  const [minScore, setMinScore] = useState(0)

  useEffect(() => {
    // Set when the tab changes, so a slow response can't overwrite the new tab
    let ignore = false

    const loadJobs = async () => {
      setLoading(true)
      setError(null)
      setUpdateErrors({})
      setJobs([])

      try {
        const data = await getJobs(status)
        if (ignore) return
        // The API returns newest first, so put the best match on top here
        setJobs(data.toSorted((a, b) => (b.score ?? -1) - (a.score ?? -1)))
      } catch (err) {
        if (!ignore) setError(getErrorMessage(err))
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadJobs()

    return () => {
      ignore = true
    }
  }, [status, runCount, retryCount])

  useEffect(() => {
    let ignore = false

    // Fetched jobs are saved as "new", which has no tab, so show how many there are
    getJobs('new')
      .then((data) => !ignore && setWaiting(data.length))
      .catch(() => !ignore && setWaiting(null))

    return () => {
      ignore = true
    }
  }, [runCount, retryCount])

  const handleStatus = async (job, newStatus) => {
    setUpdateErrors((errors) => ({ ...errors, [job._id]: null }))
    setUpdatingIds((ids) => [...ids, job._id])

    try {
      await updateJobStatus(job._id, newStatus)
      // Keep it if the user already switched to the tab it moved to
      setJobs((current) =>
        current.filter((item) => item._id !== job._id || item.status === newStatus),
      )
      setAnnouncement(`${job.title} moved to ${newStatus}`)
    } catch (err) {
      setUpdateErrors((errors) => ({ ...errors, [job._id]: getErrorMessage(err) }))
    } finally {
      setUpdatingIds((ids) => ids.filter((id) => id !== job._id))
    }
  }

  const clearFilters = () => {
    setSearch('')
    setMinScore(0)
  }

  const query = search.trim().toLowerCase()
  const filtering = query !== '' || minScore > 0
  const visibleJobs = jobs.filter(
    (job) =>
      (job.score ?? 0) >= minScore && `${job.title}\n${job.company}`.toLowerCase().includes(query),
  )

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold tracking-tight">Your job matches</h1>

      <PipelineActions pipeline={pipeline} waiting={waiting} />
      <StatusTabs status={status} onChange={(value) => setSearchParams({ status: value })} />
      <JobFilters
        search={search}
        minScore={minScore}
        onSearch={setSearch}
        onMinScore={setMinScore}
      />

      <p role="status" className="sr-only">
        {announcement}
      </p>

      {loading && <Skeleton label="Loading jobs..." />}

      {error && (
        <Message isError title="Could not load jobs">
          <p>{error}</p>
          <button type="button" className="btn" onClick={() => setRetryCount((n) => n + 1)}>
            Try again
          </button>
        </Message>
      )}

      {!loading && !error && jobs.length === 0 && (
        <Message title={`No ${status} jobs yet`}>
          <p>{EMPTY_HINTS[status]}</p>
        </Message>
      )}

      {jobs.length > 0 && (
        <div className="flex min-h-10 items-center justify-between gap-4 text-sm text-muted">
          <p>
            Showing {visibleJobs.length} of {jobs.length}
          </p>
          {filtering && (
            <button type="button" className="btn" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </div>
      )}

      {jobs.length > 0 && visibleJobs.length === 0 && (
        <Message title="No jobs match these filters">
          <p>Try a different search or a lower minimum score.</p>
        </Message>
      )}

      <ul className="space-y-4">
        {visibleJobs.map((job) => (
          <JobCard
            key={job._id}
            job={job}
            status={status}
            updating={updatingIds.includes(job._id)}
            error={updateErrors[job._id]}
            onStatus={handleStatus}
          />
        ))}
      </ul>
    </div>
  )
}
