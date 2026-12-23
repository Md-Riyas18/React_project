import { Link } from 'react-router-dom'
import { Icon } from './Icons'

const DayProgramGrid = ({ programs }) => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {programs.map((program) => (
        <Link
          key={program.id}
          to={program.path}
          className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                {program.label}
              </span>
              <span className="truncate rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600">
                {program.componentName}
              </span>
            </div>

            <h2 className="mt-4 text-lg font-bold text-slate-800 group-hover:text-blue-700">
              {program.name}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              {program.description}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition group-hover:gap-2.5 group-hover:text-blue-700">
            View Program
            <Icon name="arrow-right" className="h-4 w-4" />
          </div>
        </Link>
      ))}
    </div>
  )
}

export default DayProgramGrid
