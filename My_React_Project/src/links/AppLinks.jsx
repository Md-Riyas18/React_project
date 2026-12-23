import { NavLink } from 'react-router-dom'
import { DAYS_DATA } from '../data/daysData'
import { Icon } from '../components/common/Icons'

const navLinkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition duration-200 ${
    isActive
      ? 'bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 font-semibold shadow-lg shadow-sky-400/25'
      : 'text-sky-100/80 hover:bg-white/10 hover:text-white'
  }`

const AppLinks = ({ onNavigate, showDays = true }) => {
  return (
    <nav className="flex flex-col gap-1 px-3 py-4" aria-label="Main navigation">
      <NavLink to="/" end className={navLinkClass} onClick={onNavigate}>
        <Icon name="home" className="h-5 w-5 shrink-0" />
        <span>Home</span>
      </NavLink>

      {showDays && (
        <>
          <div className="my-2 border-t border-sky-200/15 px-3 pt-3 text-[11px] font-semibold uppercase tracking-wider text-sky-300/70">
            ❄ Practice Days
          </div>

          {DAYS_DATA.map((day) => (
            <NavLink
              key={day.id}
              to={day.path}
              className={navLinkClass}
              onClick={onNavigate}
            >
              {({ isActive }) => (
                <>
                  <Icon name={day.icon} className="h-5 w-5 shrink-0" />
                  <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                    <span className="truncate">{day.shortLabel}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
                        isActive
                          ? 'bg-slate-950/15 text-slate-950'
                          : 'bg-sky-400/15 text-sky-200'
                      }`}
                    >
                      {day.programs.length}
                    </span>
                  </div>
                </>
              )}
            </NavLink>
          ))}
        </>
      )}
    </nav>
  )
}

export default AppLinks
