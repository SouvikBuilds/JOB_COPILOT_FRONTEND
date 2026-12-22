import { Link, NavLink, Outlet } from 'react-router-dom'
import usePipeline from '../hooks/usePipeline.js'

const navClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
    isActive ? 'bg-accent-soft text-accent' : 'text-muted hover:text-ink'
  }`

export default function Layout() {
  const pipeline = usePipeline()

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-surface">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2.5 rounded-lg font-bold tracking-tight">
            <img src="/favicon.svg" alt="" className="size-8" />
            Job Copilot
          </Link>
          <nav aria-label="Main" className="flex gap-1">
            <NavLink to="/" end className={navClass}>
              Jobs
            </NavLink>
            <NavLink to="/resume" className={navClass}>
              Resume
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-8">
        <Outlet context={pipeline} />
      </main>
    </>
  )
}
