import { useEffect, useRef, useState } from 'react'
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

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
      localStorage.setItem('react-learning-theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('react-learning-theme', 'light')
    }
  }, [isDark])

  useEffect(() => {
    localStorage.setItem('react-learning-weather', weatherMode)
    localStorage.setItem('react-learning-weather-enabled', String(weatherEnabled))
    localStorage.setItem('react-learning-sound', String(soundEnabled))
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
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  const handleSelectWeather = (id) => {
    setWeatherMode(id)
    setWeatherEnabled(true)
    if (soundEnabled) {
      weatherSound.play(id)
    }
    setMenuOpen(false)
  }

  const handleToggleWeather = () => {
    const next = !weatherEnabled
    setWeatherEnabled(next)
    if (!next) {
      weatherSound.stop()
    } else if (soundEnabled) {
      weatherSound.play(weatherMode)
    }
  }

  const handleToggleSound = () => {
    const next = !soundEnabled
    setSoundEnabled(next)
    if (next && weatherEnabled) {
      weatherSound.play(weatherMode)
    } else {
      weatherSound.stop()
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-gradient-to-br from-white via-slate-50 to-sky-50 text-slate-900 transition-colors duration-300 dark:from-slate-950 dark:via-sky-950 dark:to-indigo-950 dark:text-slate-100">
      {/* Ambient Color Orbs Behind Liquid Glass */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-24 -top-20 h-[28rem] w-[28rem] rounded-full bg-sky-300/45 blur-3xl dark:bg-sky-400/20" />
        <div className="absolute -right-20 top-1/5 h-[30rem] w-[30rem] rounded-full bg-violet-300/40 blur-3xl dark:bg-cyan-300/15" />
        <div className="absolute bottom-0 left-1/4 h-[26rem] w-[26rem] rounded-full bg-cyan-200/45 blur-3xl dark:bg-indigo-400/20" />
        <div className="absolute -bottom-16 right-1/4 h-[24rem] w-[24rem] rounded-full bg-rose-200/40 blur-3xl dark:opacity-0" />
        <div className="absolute left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-100/45 blur-3xl dark:opacity-0" />
      </div>

      {/* Dynamic Weather Layer (Snow / Sun / Rain / Tornado) */}
      <WeatherEffects mode={weatherMode} enabled={weatherEnabled} />

      {/* Fixed Apple Liquid Glass Top Navbar */}
      <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between gap-2 border-b border-white/80 bg-white/45 px-3 shadow-[inset_0_-1px_0_rgba(255,255,255,0.6),0_8px_32px_rgba(15,23,42,0.08)] backdrop-blur-2xl backdrop-saturate-150 transition-colors duration-300 sm:gap-3 sm:px-6 dark:border-sky-200/20 dark:bg-slate-900/80 dark:shadow-lg dark:shadow-slate-950/30">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className={`truncate text-xs font-bold uppercase tracking-wider transition ${weatherMeta.brandColor}`}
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
              className={`inline-flex items-center overflow-hidden rounded-full border backdrop-blur-xl transition ${
                weatherEnabled
                  ? 'border-white/90 bg-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_14px_rgba(56,189,248,0.18)] dark:border-sky-300/40 dark:bg-sky-400/20 dark:shadow-sky-400/20'
                  : 'border-white/70 bg-white/35 dark:border-white/15 dark:bg-white/5'
              }`}
            >
              {/* Dropdown Button showing active weather */}
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                title="Choose weather (Snow / Sun / Rain / Tornado)"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition ${
                  weatherEnabled
                    ? 'text-slate-900 hover:bg-white/50 dark:text-sky-100 dark:hover:bg-sky-400/25'
                    : 'text-slate-600 hover:bg-white/40 dark:text-slate-300 dark:hover:bg-white/10'
                }`}
              >
                <span aria-hidden="true">{activeWeather.icon}</span>
                <span className="hidden sm:inline">{activeWeather.label}</span>
                <span
                  className={`text-[10px] opacity-75 transition-transform ${
                    menuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  ▾
                </span>
              </button>

              <span className="h-4 w-px bg-slate-300/70 dark:bg-sky-200/25" aria-hidden="true" />

              {/* On / Off Toggle */}
              <button
                type="button"
                onClick={handleToggleWeather}
                title={weatherEnabled ? `Turn ${activeWeather.label} Off` : `Turn ${activeWeather.label} On`}
                className={`px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide transition ${
                  weatherEnabled
                    ? 'bg-emerald-500/20 text-emerald-800 hover:bg-emerald-500/30 dark:bg-emerald-400/20 dark:text-emerald-200 dark:hover:bg-emerald-400/30'
                    : 'text-slate-500 hover:bg-white/40 dark:text-slate-400 dark:hover:bg-white/10'
                }`}
              >
                {weatherEnabled ? 'On' : 'Off'}
              </button>

              <span className="h-4 w-px bg-slate-300/70 dark:bg-sky-200/25" aria-hidden="true" />

              {/* Sound On / Off Toggle */}
              <button
                type="button"
                onClick={handleToggleSound}
                aria-label={soundEnabled ? 'Mute weather sound' : 'Play weather sound'}
                title={soundEnabled ? `Mute ${activeWeather.label} Sound` : `Play ${activeWeather.label} Sound`}
                className={`px-2.5 py-1.5 text-xs transition ${
                  soundEnabled && weatherEnabled
                    ? 'bg-sky-500/20 text-sky-800 hover:bg-sky-500/30 dark:bg-sky-400/25 dark:text-sky-100 dark:hover:bg-sky-400/35'
                    : 'text-slate-500 hover:bg-white/40 dark:text-slate-400 dark:hover:bg-white/10'
                }`}
              >
                <span aria-hidden="true">{soundEnabled && weatherEnabled ? '🔊' : '🔇'}</span>
              </button>
            </div>

            {/* 4-Option Apple Liquid Glass Weather Dropdown */}
            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-44 overflow-hidden rounded-2xl border border-white/85 bg-white/85 p-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_16px_40px_rgba(15,23,42,0.16)] backdrop-blur-2xl backdrop-saturate-150 dark:border-sky-200/25 dark:bg-slate-900/90 dark:shadow-2xl dark:shadow-slate-950/60"
              >
                {WEATHER_OPTIONS.map((option) => {
                  const isActive = weatherMode === option.id && weatherEnabled
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handleSelectWeather(option.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                        isActive
                          ? 'bg-sky-500/15 text-sky-800 dark:bg-sky-400/25 dark:text-sky-100'
                          : 'text-slate-700 hover:bg-white/90 dark:text-slate-200 dark:hover:bg-white/10'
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

          {/* Dark / Light Glass Toggle */}
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/55 px-2.5 py-1.5 text-xs font-semibold text-slate-800 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_14px_rgba(15,23,42,0.08)] backdrop-blur-xl transition hover:bg-white/80 sm:px-3 dark:border-sky-200/30 dark:bg-white/10 dark:text-sky-100 dark:shadow-none dark:hover:bg-white/20"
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
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-semibold backdrop-blur-xl transition sm:px-3.5 ${
              isHome
                ? 'border-white/95 bg-white/75 text-sky-700 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_6px_18px_rgba(56,189,248,0.25)] dark:border-sky-300/50 dark:bg-gradient-to-r dark:from-sky-400 dark:via-cyan-300 dark:to-sky-400 dark:text-slate-950 dark:shadow-sky-400/25'
                : 'border-white/80 bg-white/45 text-slate-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] hover:bg-white/70 dark:border-sky-200/25 dark:bg-white/10 dark:text-white dark:hover:border-sky-300/40 dark:hover:bg-white/20'
            }`}
          >
            <Icon name="home" className="h-4 w-4" />
            <span className="hidden md:inline">Home</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-20 flex-1 px-4 pb-8 pt-24 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <WeatherContext.Provider value={{ weatherMode, weatherEnabled, meta: weatherMeta }}>
            <Outlet />
          </WeatherContext.Provider>
        </div>
      </main>
    </div>
  )
}

export default MainLayout
