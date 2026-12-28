import { NavLink } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/day-11', label: 'Home', end: true },
  { to: '/day-11/register', label: 'Register' },
  { to: '/day-11/login', label: 'Login' },
  { to: '/day-11/dashboard', label: 'Dashboard' },
]

const Navbar = () => {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 rounded-t-2xl bg-gradient-to-r from-indigo-700 via-blue-700 to-sky-600 px-5 py-4 text-white shadow-md sm:px-8">
      <div>
        <h2 className="text-xl font-bold tracking-wide">Auth LocalStorage</h2>
        <p className="text-xs text-sky-100/90">
          Day-11 • Register, Login &amp; Dashboard
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {NAV_LINKS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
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
  )
}

export default Navbar
