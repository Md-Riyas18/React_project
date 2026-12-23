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
          className={`group relative h-full transition duration-300 hover:-translate-y-1.5 ${
            isWindy
              ? idx % 2 === 0
                ? 'animate-[card-breeze-sway_3.6s_ease-in-out_infinite]'
                : 'animate-[card-breeze-sway_4.1s_ease-in-out_-1.5s_infinite]'
              : ''
          }`}
        >
          {/* Weather Decorations sitting ON/AROUND each card */}
          <CardWeatherDecor variant="card" index={idx} />

          <Link
            to={day.path}
            className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/80 bg-white/35 p-6 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.98),inset_0_-1px_1px_rgba(255,255,255,0.45),0_12px_36px_rgba(15,23,42,0.09)] backdrop-blur-2xl backdrop-saturate-150 transition duration-300 hover:border-white hover:bg-white/50 hover:shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),0_20px_48px_rgba(56,189,248,0.22)] dark:border-sky-200/20 dark:bg-white/10 dark:shadow-xl dark:shadow-slate-950/30 dark:hover:border-sky-300/60 dark:hover:bg-white/15 dark:hover:shadow-[0_14px_40px_rgba(56,189,248,0.28)]"
          >
            {/* Apple Glossy Dome Reflection */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/55 via-white/15 to-transparent dark:from-sky-100/10 dark:via-transparent"
              aria-hidden="true"
            />

            {/* Diagonal Glass Light Sweep on Hover */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[140%] bg-gradient-to-r from-transparent via-white/75 to-transparent group-hover:animate-[gold-shine_1s_ease-in-out] dark:via-sky-200/20"
              aria-hidden="true"
            />

            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                {/* Translucent Glass Icon Tile */}
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl border border-white/90 bg-white/55 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_4px_14px_rgba(15,23,42,0.08)] backdrop-blur-xl transition duration-300 group-hover:scale-105 group-hover:bg-white/85 group-hover:shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_8px_20px_rgba(56,189,248,0.28)] dark:border-sky-300/30 dark:bg-sky-400/15 dark:text-sky-200 dark:shadow-none dark:group-hover:border-sky-200 dark:group-hover:bg-gradient-to-br dark:group-hover:from-sky-300 dark:group-hover:to-cyan-300 dark:group-hover:text-slate-950 dark:group-hover:shadow-sky-400/30 ${meta.accentText}`}
                >
                  <Icon name={day.icon} className="h-6 w-6" />
                </div>

                {/* Translucent Glass Badge */}
                <span className="rounded-full border border-white/85 bg-white/50 px-3 py-1 font-mono text-xs font-bold text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md dark:border-sky-200/25 dark:bg-slate-950/40 dark:text-sky-200 dark:shadow-none">
                  {day.badgeLabel}
                </span>
              </div>

              <p className={`mt-5 text-xs font-bold uppercase tracking-widest ${meta.accentText}`}>
                {day.dayNumber}
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-900 transition group-hover:text-slate-700 dark:text-white dark:group-hover:text-sky-100">
                {day.title}
              </h2>
            </div>

            <div className="relative mt-6 flex items-center justify-between border-t border-white/60 pt-4 dark:border-sky-200/15">
              <span className="text-xs font-medium text-slate-600/80 dark:text-sky-200/60">
                <span className="mr-1" aria-hidden="true">{meta.icon}</span>
                Open Main Project
              </span>
              <span className={`inline-flex items-center gap-1.5 text-sm font-semibold transition group-hover:gap-2.5 ${meta.accentText}`}>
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
