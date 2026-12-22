import api from './client.js'

// null when no resume has been uploaded yet
export const getResume = async () => {
  const res = await api.get('/resume')
  return res.data.data
}

export const uploadResume = async (file) => {
  const form = new FormData()
  // The server's multer middleware expects this exact field name
  form.append('resume', file)
  const res = await api.post('/resume/upload', form)
  return res.data.data
}
