import axios from 'axios'

// No timeout: scoring jobs and parsing a resume can take minutes
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

export const getErrorMessage = (err) => {
  if (err.response?.data?.message) return err.response.data.message
  if (err.code === 'ERR_NETWORK') return 'The server did not respond. Check that it is running.'
  return err.message
}

export default api
