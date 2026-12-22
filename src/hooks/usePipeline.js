import { useState } from 'react'
import { getErrorMessage } from '../api/client.js'
import { fetchNewJobs, scoreNewJobs } from '../api/jobs.js'

const SCORE_LIMIT = 20

// Lives in the layout, so a run survives switching between pages
export default function usePipeline() {
  const [running, setRunning] = useState(null) // 'fetch' | 'score' | null
  const [startedAt, setStartedAt] = useState(null)
  const [result, setResult] = useState(null)
  const [runCount, setRunCount] = useState(0)

  const run = async (name, action) => {
    setRunning(name)
    setStartedAt(Date.now())
    setResult(null)

    try {
      setResult({ text: await action() })
    } catch (err) {
      setResult({
        isError: true,
        // The score endpoint only answers 400 when no resume has been uploaded
        needsResume: name === 'score' && err.response?.status === 400,
        text: `Could not ${name} jobs: ${getErrorMessage(err)}`,
      })
    } finally {
      setRunning(null)
      // Tells the Jobs page to reload its list. Even a failed run may have changed some jobs.
      setRunCount((count) => count + 1)
    }
  }

  const fetchJobs = () =>
    run('fetch', async () => {
      const { fetched, kept, jobResponse } = await fetchNewJobs()
      return `Checked ${fetched} jobs: ${kept} matched your filters, ${jobResponse} new.`
    })

  const scoreJobs = () =>
    run('score', async () => {
      const { total, scored, failed } = await scoreNewJobs(SCORE_LIMIT)
      if (total === 0) return 'No jobs were waiting to be scored.'
      return `Scored ${scored} of ${total} jobs${failed ? `, ${failed} failed` : ''}.`
    })

  return { running, startedAt, result, runCount, fetchJobs, scoreJobs }
}
