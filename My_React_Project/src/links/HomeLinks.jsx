import { Link } from 'react-router-dom'
import { DAYS_DATA } from '../data/daysData'
import { Icon } from '../components/common/Icons'

const HomeLinks = () => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {DAYS_DATA.map((day) => (
        <Link
          key={day.id}
          to={day.path}
          className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-sky-200/20 bg-white/10 p-6 shadow-xl shadow-slate-950/30 backdrop-blur-md transition duration-300 hover:-translate-y-1.5 hover:border-sky-300/60 hover:bg-white/15 hover:shadow-[0_14px_40px_rgba(56,189,248,0.28)]"
        >
          {/* Frosted top shimmer */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-100/60 to-transparent"
            aria-hidden="true"
          />

          <div>
            <div className="flex items-center justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-300/30 bg-sky-400/15 text-sky-200 transition duration-300 group-hover:border-sky-200 group-hover:bg-gradient-to-br group-hover:from-sky-300 group-hover:to-cyan-300 group-hover:text-slate-950 group-hover:shadow-lg group-hover:shadow-sky-400/30">
                <Icon name={day.icon} className="h-6 w-6" />
              </div>
              <span className="rounded-full border border-sky-200/25 bg-slate-950/40 px-3 py-1 font-mono text-xs font-bold text-sky-200">
                {day.badgeLabel}
              </span>
            </div>

            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-sky-300">
              {day.dayNumber}
            </p>
            <h2 className="mt-1 text-xl font-bold text-white transition group-hover:text-sky-100">
              {day.title}
            </h2>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-sky-200/15 pt-4">
            <span className="text-xs font-medium text-sky-200/60">
              ❄ Open Main Project
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition group-hover:gap-2.5 group-hover:text-white">
              View Details
              <Icon name="arrow-right" className="h-4 w-4" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default HomeLinks
