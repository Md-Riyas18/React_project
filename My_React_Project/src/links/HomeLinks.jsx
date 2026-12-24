import { Link } from 'react-router-dom'
import { DAYS_DATA } from '../data/daysData'
import { Icon } from '../components/common/Icons'
import CardWeatherDecor from '../components/common/CardWeatherDecor'
import { useWeather } from '../context/WeatherContext'

const HomeLinks = () => {
  const { meta, weatherMode, weatherEnabled } = useWeather()
  const isWindy = weatherMode === 'tornado' && weatherEnabled

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {DAYS_DATA.map((day, idx) => (
        <div
          key={day.id}
          className={`group relative h-full [contain:layout] transition-transform duration-200 hover:-translate-y-1 ${
            isWindy
              ? idx % 2 === 0
                ? 'animate-[card-breeze-sway_3.6s_ease-in-out_infinite]'
                : 'animate-[card-breeze-sway_4.1s_ease-in-out_-1.5s_infinite]'
              : ''
          }`}
        >
          <CardWeatherDecor variant="card" index={idx} />

          <Link
            to={day.path}
            className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/85 bg-white/70 p-6 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.98),inset_0_-1px_1px_rgba(255,255,255,0.45),0_10px_28px_rgba(15,23,42,0.08)] active:scale-[0.98] sm:bg-white/50 sm:backdrop-blur-md sm:hover:border-white sm:hover:bg-white/65 sm:hover:shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),0_16px_36px_rgba(56,189,248,0.2)] dark:border-sky-200/20 dark:bg-slate-900/55 dark:shadow-xl dark:shadow-slate-950/30 dark:sm:bg-white/10 dark:sm:hover:border-sky-300/60 dark:sm:hover:bg-white/15"
          >
            {/* Glossy top dome highlight */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/50 via-white/10 to-transparent dark:from-sky-100/10 dark:via-transparent"
              aria-hidden="true"
            />

            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl border border-white/90 bg-white/75 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_4px_10px_rgba(15,23,42,0.07)] transition-transform duration-150 group-hover:scale-105 dark:border-sky-300/30 dark:bg-sky-400/15 dark:text-sky-200 dark:shadow-none ${meta.accentText}`}
                >
                  <Icon name={day.icon} className="h-6 w-6" />
                </div>

                <span className="rounded-full border border-white/90 bg-white/70 px-3 py-1 font-mono text-xs font-bold text-slate-700 dark:border-sky-200/25 dark:bg-slate-950/40 dark:text-sky-200">
                  {day.badgeLabel}
                </span>
              </div>

              <p className={`mt-5 text-xs font-bold uppercase tracking-widest ${meta.accentText}`}>
                {day.dayNumber}
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                {day.title}
              </h2>
            </div>

            <div className="relative mt-6 flex items-center justify-between border-t border-white/70 pt-4 dark:border-sky-200/15">
              <span className="text-xs font-medium text-slate-600/85 dark:text-sky-200/65">
                <span className="mr-1" aria-hidden="true">{meta.icon}</span>
                Open Main Project
              </span>
              <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${meta.accentText}`}>
                View Details
                <Icon name="arrow-right" className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </div>
      ))}
    </div>
  )
}

export default HomeLinks
