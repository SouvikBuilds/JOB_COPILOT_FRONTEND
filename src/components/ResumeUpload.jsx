import { useRef, useState } from 'react'

// Same limit as the server's multer middleware
const MAX_SIZE = 5 * 1024 * 1024

const validate = (file) => {
  if (file.type !== 'application/pdf') return 'Choose a PDF file.'
  if (file.size > MAX_SIZE) return 'The file must be 5 MB or smaller.'
  return null
}

export default function ResumeUpload({ hasResume, uploading, error, onUpload }) {
  const inputRef = useRef(null)
  const [file, setFile] = useState(null)
  const [fileError, setFileError] = useState(null)

  const chooseFile = (chosen) => {
    if (!chosen || uploading) return
    const problem = validate(chosen)
    setFileError(problem)
    setFile(problem ? null : chosen)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const uploaded = await onUpload(file)
    if (uploaded) {
      setFile(null)
      inputRef.current.value = ''
    }
  }

  const message = fileError || error

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <h2 className="text-lg font-bold">{hasResume ? 'Replace your resume' : 'Upload your resume'}</h2>

      <label
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault()
          chooseFile(e.dataTransfer.files[0])
        }}
        className={`block rounded-xl border-2 border-dashed border-control px-4 py-8 text-center transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent ${
          uploading ? 'opacity-55' : 'cursor-pointer hover:bg-accent-soft'
        }`}
      >
        <span className="block font-semibold break-words">
          {file ? file.name : 'Choose a PDF or drop it here'}
        </span>
        <span className="mt-1 block text-sm text-muted">PDF only, up to 5 MB</span>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          disabled={uploading}
          aria-describedby="resume-note"
          onChange={(e) => chooseFile(e.target.files[0])}
          className="sr-only"
        />
      </label>

      <p id="resume-note" className="text-sm text-muted">
        {hasResume && 'This replaces your saved resume. '}A new resume doesn't change the scores of
        jobs already scored. It only affects jobs you score from now on.
      </p>

      {message && (
        <p role="alert" className="text-sm font-medium text-danger">
          {message}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={!file || uploading}>
          {hasResume ? 'Replace resume' : 'Upload resume'}
        </button>
        <p role="status" className="text-sm">
          {uploading && 'Parsing your resume...'}
        </p>
      </div>
    </form>
  )
}
