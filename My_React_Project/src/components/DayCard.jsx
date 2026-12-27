import { Link } from 'react-router-dom'
import { Icon } from './Icons'
import CardWeatherDecor from './CardWeatherDecor'
import { useWeather } from './WeatherContext'

/**
 * Simple Reusable Day Card (Props + Tailwind CSS)
 * Pass props: dayNumber, title, path, icon, badgeLabel
 */
const DayCard = ({
  dayNumber,
  title,
  path,
  icon = 'blocks',
  badgeLabel = 'App.jsx',
  footerText = 'Open Main Project',
  actionText = 'View Details',
  index = 0,
}) => {
  const { meta, weatherMode, weatherEnabled } = useWeather()
  const isWindy = weatherMode === 'tornado' && weatherEnabled

  return (
    <div
      className={`group relative h-full [contain:layout] transition-transform duration-200 hover:-translate-y-1 ${
        isWindy
          ? index % 2 === 0
            ? 'animate-[card-breeze-sway_3.6s_ease-in-out_infinite]'
            : 'animate-[card-breeze-sway_4.1s_ease-in-out_-1.5s_infinite]'
          : ''
      }`}
    >
      <CardWeatherDecor variant="card" index={index} />

      <Link
        to={path}
        className="relative flex h-full min-h-[212px] flex-col overflow-hidden rounded-3xl border border-white/85 bg-white/70 p-6 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.98),inset_0_-1px_1px_rgba(255,255,255,0.45),0_10px_28px_rgba(15,23,42,0.08)] active:scale-[0.98] sm:bg-white/50 sm:backdrop-blur-md sm:hover:border-white sm:hover:bg-white/65 sm:hover:shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),0_16px_36px_rgba(56,189,248,0.2)] dark:border-sky-200/20 dark:bg-slate-900/55 dark:shadow-xl dark:shadow-slate-950/30 dark:sm:bg-white/10 dark:sm:hover:border-sky-300/60 dark:sm:hover:bg-white/15"
      >
        {/* Glossy top dome highlight */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/50 via-white/10 to-transparent dark:from-sky-100/10 dark:via-transparent"
          aria-hidden="true"
        />

        {/* Top row: Icon + Badge */}
        <div className="relative flex items-center justify-between gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/90 bg-white/75 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_4px_10px_rgba(15,23,42,0.07)] transition-transform duration-150 group-hover:scale-105 dark:border-sky-300/30 dark:bg-sky-400/15 dark:text-sky-200 dark:shadow-none ${meta.accentText}`}
          >
            <Icon name={icon} className="h-6 w-6" />
          </div>

          <span className="shrink-0 whitespace-nowrap rounded-full border border-white/90 bg-white/70 px-3 py-1 font-mono text-xs font-bold text-slate-700 dark:border-sky-200/25 dark:bg-slate-950/40 dark:text-sky-200">
            {badgeLabel}
          </span>
        </div>

        {/* Middle section: equal height title keeps every row aligned */}
        <div className="relative mt-5 flex-1">
          <p className={`whitespace-nowrap text-xs font-bold uppercase tracking-widest ${meta.accentText}`}>
            {dayNumber}
          </p>
          <h2 className="mt-1.5 min-h-[3.5rem] line-clamp-2 text-xl font-bold leading-7 text-slate-900 dark:text-white">
            {title}
          </h2>
        </div>

        {/* Bottom action row: always lined up horizontally */}
        <div className="relative mt-5 flex items-center justify-between gap-2 border-t border-white/70 pt-4 dark:border-sky-200/15">
          <span className="whitespace-nowrap text-xs font-medium text-slate-600/85 dark:text-sky-200/65">
            <span className="mr-1" aria-hidden="true">{meta.icon}</span>
            {footerText}
          </span>
          <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold ${meta.accentText}`}>
            {actionText}
            <Icon name="arrow-right" className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </div>
  )
}

export default DayCard
