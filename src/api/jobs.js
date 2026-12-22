import api from './client.js'

export const getJobs = async (status) => {
  const res = await api.get('/jobs', { params: { status } })
  // axios wraps the body in data, and ApiResponse has its own data inside it
  return res.data.data
}

export const updateJobStatus = async (jobId, newStatus) => {
  const res = await api.patch(`/jobs/${jobId}/status`, { newStatus })
  return res.data.data
}

// Returns { fetched, kept, jobResponse }, where jobResponse is the number of newly saved jobs
export const fetchNewJobs = async () => {
  const res = await api.post('/jobs/fetch')
  return res.data.data
}

// Returns { total, scored, failed }
export const scoreNewJobs = async (limit) => {
  const res = await api.post('/jobs/score', null, { params: { limit } })
  return res.data.data
}
