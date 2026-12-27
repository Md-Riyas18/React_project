import DayCard from '../components/DayCard'
import CardWeatherDecor from '../components/CardWeatherDecor'
import { useWeather } from '../components/WeatherContext'
import { DAYS_LIST } from '../Cardadding/daysList'

const Home = () => {
  const { meta } = useWeather()

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="group relative">
        <CardWeatherDecor variant="hero" />

        <div className="relative overflow-hidden rounded-3xl border border-white/85 bg-white/70 p-6 text-center shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.98),inset_0_-1px_1px_rgba(255,255,255,0.45),0_14px_34px_rgba(15,23,42,0.09)] sm:bg-white/50 sm:p-10 sm:backdrop-blur-md dark:border-sky-200/25 dark:bg-slate-900/55 dark:shadow-2xl dark:shadow-slate-950/35 dark:sm:bg-white/10">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/55 via-white/15 to-transparent dark:from-sky-100/10 dark:via-transparent"
            aria-hidden="true"
          />

          <span
            className={`pointer-events-none absolute left-6 top-5 hidden text-2xl sm:block ${meta.leftIconColor}`}
            aria-hidden="true"
          >
            {meta.leftCorner}
          </span>
          <span
            className={`pointer-events-none absolute bottom-5 right-6 hidden text-3xl sm:block ${meta.rightIconColor}`}
            aria-hidden="true"
          >
            {meta.rightCorner}
          </span>

          <h1
            className={`relative bg-gradient-to-r bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl ${meta.heroTitle}`}
          >
            REACT LEARNING
          </h1>
        </div>
      </div>

      {/* Perfectly Aligned Auto-Fill Responsive Card Grid */}
      <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-[repeat(auto-fill,minmax(260px,1fr))] sm:gap-6">
        {DAYS_LIST.map((day, idx) => (
          <DayCard
            key={day.path}
            dayNumber={day.dayNumber}
            title={day.title}
            path={day.path}
            icon={day.icon}
            badgeLabel={day.badgeLabel}
            index={idx}
          />
        ))}

        {/*
          Manual card example (just copy-paste & pass props!):

          <DayCard
            dayNumber="DAY - 11"
            title="My New Project"
            path="/day-11"
            icon="zap"
            badgeLabel="App.jsx"
            index={DAYS_LIST.length}
          />
        */}
      </div>
    </div>
  )
}

export default Home
