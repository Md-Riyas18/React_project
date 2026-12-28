import { NavLink, Outlet } from 'react-router-dom'

/**
 * Reusable Multi-Page Router Shell (Navbar + Outlet)
 *
 * Use this for ANY day with multiple sub-pages (Day-11, Day-12, etc.):
 *   <DayRouter
 *     title="My Multi-Page App"
 *     subtitle="Day-12"
 *     links={[
 *       { to: '/day-12', label: 'Home', end: true },
 *       { to: '/day-12/about', label: 'About' },
 *       { to: '/day-12/contact', label: 'Contact' },
 *     ]}
 *   />
 */
const DayRouter = ({ title, subtitle, links = [] }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <nav className="flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-indigo-700 via-blue-700 to-sky-600 px-5 py-4 text-white shadow-sm sm:px-6">
        <div className="min-w-0">
          <h2 className="truncate text-lg font-bold tracking-wide sm:text-xl">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-sky-100/90">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-white/90 hover:bg-white/15 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      <div className="min-h-[420px] bg-slate-50 p-4 sm:p-8">
        <Outlet />
      </div>
    </div>
  )
}

export default DayRouter
