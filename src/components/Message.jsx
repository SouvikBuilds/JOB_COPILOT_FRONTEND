// A box for empty, info and error states, with an optional action below the text
export default function Message({ title, isError = false, children }) {
  return (
    <div role={isError ? 'alert' : undefined} className="card py-10 text-center">
      <p className={`font-semibold ${isError ? 'text-danger' : ''}`}>{title}</p>
      {children && <div className="mt-2 space-y-4 text-sm text-muted">{children}</div>}
    </div>
  )
}
