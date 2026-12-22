import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="card py-16 text-center">
      <h1 className="text-3xl font-extrabold tracking-tight">Page not found</h1>
      <p className="mt-2 mb-6 text-muted">There is nothing at this address.</p>
      <Link to="/" className="btn btn-primary">
        Go to jobs
      </Link>
    </div>
  )
}
