import { Link } from 'react-router-dom'
import { Icon } from './Icons'
import CardWeatherDecor from './CardWeatherDecor'
import { useWeather } from '../../context/WeatherContext'

const ProgramShell = ({ dayLabel, dayPath, title, componentName, description, children }) => {
  const { meta } = useWeather()
  const backTo = dayPath || '/'

  return (
    <div className="space-y-6">
      <div className="relative">
        <CardWeatherDecor variant="hero" />

        <div className="relative flex flex-wrap items-start justify-between gap-4 overflow-hidden rounded-3xl border border-white/85 bg-white/70 p-5 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.98),inset_0_-1px_1px_rgba(255,255,255,0.45),0_12px_28px_rgba(15,23,42,0.08)] sm:bg-white/50 sm:backdrop-blur-md dark:border-sky-200/25 dark:bg-slate-900/55 dark:shadow-xl dark:shadow-slate-950/30 dark:sm:bg-white/10">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/50 to-transparent dark:from-sky-100/10"
            aria-hidden="true"
          />

          <div className="relative min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full border border-white/90 bg-white/80 px-2.5 py-0.5 text-xs font-bold dark:border-sky-300/35 dark:bg-sky-400/20 dark:text-sky-100 ${meta.accentText}`}
              >
                <span className="mr-1" aria-hidden="true">{meta.icon}</span>
                {dayLabel}
              </span>
              {componentName && (
                <span className="rounded-full border border-white/85 bg-white/65 px-2.5 py-0.5 font-mono text-xs text-slate-700 dark:border-sky-200/20 dark:bg-slate-950/45 dark:text-sky-200">
                  {componentName}
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h1>
            {description && (
              <p className="text-sm text-slate-600 dark:text-sky-100/75">{description}</p>
            )}
          </div>

          <Link
            to={backTo}
            className="relative inline-flex items-center gap-1.5 rounded-full border border-white/95 bg-white/85 px-4 py-2 text-sm font-semibold text-sky-700 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_6px_14px_rgba(56,189,248,0.18)] active:scale-95 hover:bg-white dark:border-sky-300/40 dark:bg-gradient-to-r dark:from-sky-400 dark:via-cyan-300 dark:to-sky-400 dark:text-slate-950 dark:shadow-none"
          >
            <Icon name="arrow-left" className="h-4 w-4" />
            Back
          </Link>
        </div>
      </div>

      {/* High-contrast crisp program window */}
      <div className="overflow-x-auto rounded-3xl border border-white/85 bg-white/92 p-4 text-slate-800 shadow-[0_14px_32px_rgba(15,23,42,0.08)] sm:p-6 dark:border-sky-200/30 dark:bg-white/95 dark:shadow-2xl dark:shadow-slate-950/40">
        {children}
      </div>
    </div>
  )
}

export default ProgramShell
