import { useEffect, useState } from 'react'
import { getErrorMessage } from '../api/client.js'
import { getResume, uploadResume } from '../api/resume.js'
import Message from '../components/Message.jsx'
import ResumeProfile from '../components/ResumeProfile.jsx'
import ResumeUpload from '../components/ResumeUpload.jsx'
import Skeleton from '../components/Skeleton.jsx'

export default function Resume() {
  const [resume, setResume] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState(null)

  useEffect(() => {
    let ignore = false

    const loadResume = async () => {
      setLoading(true)
      setError(null)

      try {
        const data = await getResume()
        if (!ignore) setResume(data)
      } catch (err) {
        if (!ignore) setError(getErrorMessage(err))
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadResume()

    return () => {
      ignore = true
    }
  }, [retryCount])

  // Returns whether it worked, so the form knows if it can clear the chosen file
  const handleUpload = async (file) => {
    setUploading(true)
    setUploadError(null)

    try {
      setResume(await uploadResume(file))
      return true
    } catch (err) {
      setUploadError(`Could not upload your resume: ${getErrorMessage(err)}`)
      return false
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold tracking-tight">Your resume</h1>

      {loading && <Skeleton label="Loading your resume..." count={2} />}

      {error && (
        <Message isError title="Could not load your resume">
          <p>{error}</p>
          <button type="button" className="btn" onClick={() => setRetryCount((n) => n + 1)}>
            Try again
          </button>
        </Message>
      )}

      {!loading && !error && (
        <>
          {!resume && (
            <Message title="No resume yet">
              <p>Upload one so jobs can be scored against your skills and projects.</p>
            </Message>
          )}
          <ResumeUpload
            hasResume={resume !== null}
            uploading={uploading}
            error={uploadError}
            onUpload={handleUpload}
          />
          {resume && <ResumeProfile resume={resume} />}
        </>
      )}
    </div>
  )
}
