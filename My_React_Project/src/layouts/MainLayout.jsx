import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import Snowfall from '../components/common/Snowfall'
import { Icon } from '../components/common/Icons'
import { DAYS_DATA } from '../data/daysData'

const getPageMeta = (pathname) => {
  if (pathname === '/') {
    return { title: 'Home', breadcrumb: '' }
  }

  for (const day of DAYS_DATA) {
    if (pathname === day.path) {
      return {
        title: `${day.shortLabel} — ${day.title}`,
        breadcrumb: day.shortLabel,
      }
    }
    if (pathname.startsWith(`${day.path}/`)) {
      const sub = pathname.slice(day.path.length + 1)
      const subLabel = sub
        .split('/')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' / ')
      return {
        title: `${day.shortLabel} — ${subLabel}`,
        breadcrumb: `${day.shortLabel} / ${subLabel}`,
      }
    }
  }

  return { title: 'Page Not Found', breadcrumb: '404' }
}

const MainLayout = () => {
  const [snowEnabled, setSnowEnabled] = useState(true)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const { title, breadcrumb } = getPageMeta(pathname)

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-gradient-to-br from-slate-950 via-sky-950 to-indigo-950 text-slate-100">
      {/* Ambient Winter Aurora Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-cyan-300/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />
      </div>

      {/* Falling Snow Layer */}
      <Snowfall enabled={snowEnabled} />

      {/* Frosted Fixed Top Navbar */}
      <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between gap-4 border-b border-sky-200/20 bg-slate-900/80 px-4 shadow-lg shadow-slate-950/30 backdrop-blur-xl sm:px-6">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="text-xs font-bold uppercase tracking-wider text-sky-300 transition hover:text-white"
            >
              ❄ REACT LEARNING
            </Link>
            {breadcrumb && (
              <>
                <span className="hidden text-sky-200/30 sm:inline">•</span>
                <span className="hidden truncate text-xs text-sky-100/60 sm:inline">
                  {breadcrumb}
                </span>
              </>
            )}
          </div>
          <h2 className="truncate text-sm font-bold text-white sm:text-base">
            {title}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setSnowEnabled((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              snowEnabled
                ? 'border-sky-300/40 bg-sky-400/20 text-sky-100 shadow-sm shadow-sky-400/20 hover:bg-sky-400/30'
                : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
            title="Toggle snowfall animation"
          >
            <span aria-hidden="true">❄</span>
            <span className="hidden sm:inline">
              {snowEnabled ? 'Snow On' : 'Snow Off'}
            </span>
          </button>

          <Link
            to="/"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              isHome
                ? 'border-sky-300/50 bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 shadow-sm shadow-sky-400/25'
                : 'border-sky-200/25 bg-white/10 text-white hover:border-sky-300/40 hover:bg-white/20'
            }`}
          >
            <Icon name="home" className="h-4 w-4" />
            <span>Home</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-20 flex-1 px-4 pb-8 pt-20 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default MainLayout
