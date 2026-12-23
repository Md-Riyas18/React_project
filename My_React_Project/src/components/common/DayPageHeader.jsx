import { Link } from 'react-router-dom'
import { Icon } from './Icons'

const DayPageHeader = ({ day }) => {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-700">
            {day.dayNumber}
          </span>
          <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-xs text-slate-600">
            {day.sourceFolder}
          </span>
          <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
            {day.programs.length}{' '}
            {day.programs.length === 1 ? 'Program' : 'Programs'}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
          {day.shortLabel.toUpperCase()} – AVAILABLE PROGRAMS
        </h1>
        <p className="text-sm text-slate-500">
          {day.title}: {day.description}
        </p>
      </div>

      <Link
        to="/"
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
      >
        <Icon name="arrow-left" className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  )
}

export default DayPageHeader
