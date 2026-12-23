import { Link } from 'react-router-dom'
import { Icon } from './Icons'

const ProgramShell = ({ dayLabel, dayPath, title, componentName, description, children }) => {
  const backTo = dayPath || '/'

  return (
    <div className="space-y-6">
      {/* Frosted Header Card */}
      <div className="relative flex flex-wrap items-start justify-between gap-4 overflow-hidden rounded-2xl border border-sky-200/25 bg-white/10 p-5 shadow-xl shadow-slate-950/30 backdrop-blur-xl">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-200/70 to-transparent"
          aria-hidden="true"
        />

        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-sky-300/35 bg-sky-400/20 px-2.5 py-0.5 text-xs font-bold text-sky-100">
              ❄ {dayLabel}
            </span>
            {componentName && (
              <span className="rounded-md border border-sky-200/20 bg-slate-950/45 px-2.5 py-0.5 font-mono text-xs text-sky-200">
                {componentName}
              </span>
            )}
          </div>
          <h1 className="text-2xl font-bold text-white">{title}</h1>
          {description && <p className="text-sm text-sky-100/75">{description}</p>}
        </div>

        <Link
          to={backTo}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-400/25 transition hover:from-sky-300 hover:to-cyan-200"
        >
          <Icon name="arrow-left" className="h-4 w-4" />
          Back
        </Link>
      </div>

      {/* High-contrast Frosted Program Window */}
      <div className="overflow-x-auto rounded-2xl border border-sky-200/35 bg-white/95 p-4 text-slate-800 shadow-2xl shadow-slate-950/40 backdrop-blur-md sm:p-6">
        {children}
      </div>
    </div>
  )
}

export default ProgramShell
