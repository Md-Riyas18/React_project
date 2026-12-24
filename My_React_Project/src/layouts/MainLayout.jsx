import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import WeatherEffects from '../components/common/WeatherEffects'
import { Icon } from '../components/common/Icons'
import { DAYS_DATA } from '../data/daysData'
import { weatherSound } from '../utils/weatherSounds'
import { WeatherContext, WEATHER_META } from '../context/WeatherContext'

const WEATHER_OPTIONS = [
  { id: 'snow', icon: '❄', label: 'Snow' },
  { id: 'sun', icon: '☀', label: 'Sun' },
  { id: 'rain', icon: '🌧', label: 'Rain' },
  { id: 'tornado', icon: '🌪', label: 'Tornado' },
]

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
  const [weatherMode, setWeatherMode] = useState(() => {
    const saved = localStorage.getItem('react-learning-weather')
    return WEATHER_OPTIONS.some((o) => o.id === saved) ? saved : 'snow'
  })
  const [weatherEnabled, setWeatherEnabled] = useState(() => {
    const saved = localStorage.getItem('react-learning-weather-enabled')
    return saved ? saved === 'true' : true
  })
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = localStorage.getItem('react-learning-sound')
    return saved === 'true'
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('react-learning-theme')
    return saved ? saved === 'dark' : true
  })

  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const { title, breadcrumb } = getPageMeta(pathname)
  const activeWeather = WEATHER_OPTIONS.find((o) => o.id === weatherMode) || WEATHER_OPTIONS[0]
  const weatherMeta = WEATHER_META[weatherMode] || WEATHER_META.snow

  // Synchronous instant theme toggle — zero lag!
  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev
      document.documentElement.classList.toggle('dark', next)
      try {
        localStorage.setItem('react-learning-theme', next ? 'dark' : 'light')
      } catch {
        // ignore storage restrictions
      }
      return next
    })
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  useEffect(() => {
    try {
      localStorage.setItem('react-learning-weather', weatherMode)
      localStorage.setItem('react-learning-weather-enabled', String(weatherEnabled))
      localStorage.setItem('react-learning-sound', String(soundEnabled))
    } catch {
      // ignore storage restrictions
    }
  }, [weatherMode, weatherEnabled, soundEnabled])

  useEffect(() => {
    if (weatherEnabled && soundEnabled) {
      weatherSound.play(weatherMode)
    } else {
      weatherSound.stop()
    }
    return () => weatherSound.stop()
  }, [weatherMode, weatherEnabled, soundEnabled])

  useEffect(() => {
    if (!menuOpen) return
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [menuOpen])

  const handleSelectWeather = useCallback(
    (id) => {
      setWeatherMode(id)
      setWeatherEnabled(true)
      if (soundEnabled) {
        weatherSound.play(id)
      }
      setMenuOpen(false)
    },
    [soundEnabled],
  )

  const handleToggleWeather = useCallback(() => {
    setWeatherEnabled((prev) => {
      const next = !prev
      if (!next) {
        weatherSound.stop()
      } else if (soundEnabled) {
        weatherSound.play(weatherMode)
      }
      return next
    })
  }, [soundEnabled, weatherMode])

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev
      if (next && weatherEnabled) {
        weatherSound.play(weatherMode)
      } else {
        weatherSound.stop()
      }
      return next
    })
  }, [weatherEnabled, weatherMode])

  const contextValue = useMemo(
    () => ({ weatherMode, weatherEnabled, meta: weatherMeta }),
    [weatherMode, weatherEnabled, weatherMeta],
  )

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[radial-gradient(circle_at_12%_8%,rgba(125,211,252,0.4),transparent_40%),radial-gradient(circle_at_88%_20%,rgba(196,181,253,0.36),transparent_42%),radial-gradient(circle_at_25%_90%,rgba(165,243,252,0.38),transparent_40%),radial-gradient(circle_at_80%_90%,rgba(254,205,211,0.3),transparent_38%),linear-gradient(135deg,#ffffff_0%,#f8fafc_50%,#f0f9ff_100%)] text-slate-900 dark:bg-[radial-gradient(circle_at_10%_10%,rgba(56,189,248,0.18),transparent_40%),radial-gradient(circle_at_90%_24%,rgba(34,211,238,0.14),transparent_42%),radial-gradient(circle_at_35%_95%,rgba(129,140,248,0.18),transparent_42%),linear-gradient(135deg,#020617_0%,#082f49_50%,#1e1b4b_100%)] dark:text-slate-100">
      {/* Dynamic Weather Layer (Snow / Sun / Rain / Tornado-Wind) */}
      <WeatherEffects mode={weatherMode} enabled={weatherEnabled} />

      {/* Fixed Apple Liquid Glass Top Navbar */}
      <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between gap-2 border-b border-white/85 bg-white/75 px-3 shadow-[inset_0_-1px_0_rgba(255,255,255,0.7),0_6px_24px_rgba(15,23,42,0.08)] sm:gap-3 sm:px-6 sm:bg-white/60 sm:backdrop-blur-md dark:border-sky-200/20 dark:bg-slate-900/90 dark:shadow-lg dark:shadow-slate-950/30 dark:sm:bg-slate-900/80">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className={`truncate text-xs font-bold uppercase tracking-wider ${weatherMeta.brandColor}`}
            >
              <span className="mr-1" aria-hidden="true">{weatherMeta.icon}</span>
              REACT LEARNING
            </Link>
            {breadcrumb && (
              <>
                <span className="hidden text-slate-400/70 sm:inline dark:text-sky-200/30">•</span>
                <span className="hidden truncate text-xs text-slate-600 sm:inline dark:text-sky-100/60">
                  {breadcrumb}
                </span>
              </>
            )}
          </div>
          <h2 className="truncate text-sm font-bold text-slate-900 sm:text-base dark:text-white">
            {title}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Weather Dropdown Pill: [Active Weather ▾ | On/Off | 🔊/🔇] */}
          <div ref={menuRef} className="relative">
            <div
              className={`inline-flex items-center overflow-hidden rounded-full border ${
                weatherEnabled
                  ? 'border-white/95 bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_12px_rgba(56,189,248,0.16)] dark:border-sky-300/40 dark:bg-sky-400/20 dark:shadow-none'
                  : 'border-white/80 bg-white/55 dark:border-white/15 dark:bg-white/5'
              }`}
            >
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                title="Choose weather (Snow / Sun / Rain / Tornado)"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold ${
                  weatherEnabled
                    ? 'text-slate-900 hover:bg-white/60 dark:text-sky-100 dark:hover:bg-sky-400/25'
                    : 'text-slate-600 hover:bg-white/50 dark:text-slate-300 dark:hover:bg-white/10'
                }`}
              >
                <span aria-hidden="true">{activeWeather.icon}</span>
                <span className="hidden sm:inline">{activeWeather.label}</span>
                <span
                  className={`text-[10px] opacity-75 ${menuOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                >
                  ▾
                </span>
              </button>

              <span className="h-4 w-px bg-slate-300/70 dark:bg-sky-200/25" aria-hidden="true" />

              <button
                type="button"
                onClick={handleToggleWeather}
                title={weatherEnabled ? `Turn ${activeWeather.label} Off` : `Turn ${activeWeather.label} On`}
                className={`px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide ${
                  weatherEnabled
                    ? 'bg-emerald-500/20 text-emerald-800 hover:bg-emerald-500/30 dark:bg-emerald-400/20 dark:text-emerald-200 dark:hover:bg-emerald-400/30'
                    : 'text-slate-500 hover:bg-white/50 dark:text-slate-400 dark:hover:bg-white/10'
                }`}
              >
                {weatherEnabled ? 'On' : 'Off'}
              </button>

              <span className="h-4 w-px bg-slate-300/70 dark:bg-sky-200/25" aria-hidden="true" />

              <button
                type="button"
                onClick={handleToggleSound}
                aria-label={soundEnabled ? 'Mute weather sound' : 'Play weather sound'}
                title={soundEnabled ? `Mute ${activeWeather.label} Sound` : `Play ${activeWeather.label} Sound`}
                className={`px-2.5 py-1.5 text-xs ${
                  soundEnabled && weatherEnabled
                    ? 'bg-sky-500/20 text-sky-800 hover:bg-sky-500/30 dark:bg-sky-400/25 dark:text-sky-100 dark:hover:bg-sky-400/35'
                    : 'text-slate-500 hover:bg-white/50 dark:text-slate-400 dark:hover:bg-white/10'
                }`}
              >
                <span aria-hidden="true">{soundEnabled && weatherEnabled ? '🔊' : '🔇'}</span>
              </button>
            </div>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-44 overflow-hidden rounded-2xl border border-white/90 bg-white/95 p-1.5 shadow-[0_16px_36px_rgba(15,23,42,0.16)] sm:bg-white/85 sm:backdrop-blur-md dark:border-sky-200/25 dark:bg-slate-900/95 dark:shadow-2xl dark:shadow-slate-950/60"
              >
                {WEATHER_OPTIONS.map((option) => {
                  const isActive = weatherMode === option.id && weatherEnabled
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handleSelectWeather(option.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-semibold ${
                        isActive
                          ? 'bg-sky-500/15 text-sky-800 dark:bg-sky-400/25 dark:text-sky-100'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span aria-hidden="true">{option.icon}</span>
                        <span>{option.label}</span>
                      </span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                          isActive
                            ? 'bg-emerald-500/25 text-emerald-800 dark:bg-emerald-400/30 dark:text-emerald-200'
                            : 'bg-slate-200/70 text-slate-500 dark:bg-white/10 dark:text-slate-400'
                        }`}
                      >
                        {isActive ? 'On' : 'Off'}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Instant Dark / Light Glass Toggle */}
          <button
            type="button"
            onClick={handleToggleTheme}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/95 bg-white/80 px-2.5 py-1.5 text-xs font-semibold text-slate-800 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_12px_rgba(15,23,42,0.08)] hover:bg-white active:scale-95 sm:px-3 dark:border-sky-200/30 dark:bg-white/10 dark:text-sky-100 dark:shadow-none dark:hover:bg-white/20"
            title={isDark ? 'Switch to Light Glass Mode' : 'Switch to Dark Mode'}
          >
            <span aria-hidden="true">{isDark ? '☀' : '☾'}</span>
            <span className="hidden md:inline">
              {isDark ? 'Light' : 'Dark'}
            </span>
          </button>

          {/* Home Button */}
          <Link
            to="/"
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-semibold active:scale-95 sm:px-3.5 ${
              isHome
                ? 'border-white/95 bg-white/90 text-sky-700 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_6px_16px_rgba(56,189,248,0.22)] dark:border-sky-300/50 dark:bg-gradient-to-r dark:from-sky-400 dark:via-cyan-300 dark:to-sky-400 dark:text-slate-950 dark:shadow-none'
                : 'border-white/85 bg-white/70 text-slate-800 hover:bg-white dark:border-sky-200/25 dark:bg-white/10 dark:text-white dark:hover:bg-white/20'
            }`}
          >
            <Icon name="home" className="h-4 w-4" />
            <span className="hidden md:inline">Home</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-20 flex-1 px-4 pb-8 pt-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <WeatherContext.Provider value={contextValue}>
            <Outlet />
          </WeatherContext.Provider>
        </div>
      </main>
    </div>
  )
}

export default MainLayout
