import HomeLinks from '../links/HomeLinks'
import CardWeatherDecor from '../components/common/CardWeatherDecor'
import { useWeather } from '../context/WeatherContext'

const Home = () => {
  const { meta } = useWeather()

  return (
    <div className="space-y-8">
      {/* Apple Liquid Glass Hero — adapts icon & colors to active weather */}
      <div className="group relative">
        <CardWeatherDecor variant="hero" />

        <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-white/35 p-6 text-center shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.98),inset_0_-1px_1px_rgba(255,255,255,0.45),0_20px_50px_rgba(15,23,42,0.10)] backdrop-blur-2xl backdrop-saturate-150 transition duration-300 sm:p-10 dark:border-sky-200/25 dark:bg-white/10 dark:shadow-2xl dark:shadow-slate-950/40">
          {/* Top Glossy Glass Dome Reflection */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/55 via-white/15 to-transparent dark:from-sky-100/10 dark:via-transparent"
            aria-hidden="true"
          />

          {/* Diagonal Glass Sheen on Hover */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[140%] bg-gradient-to-r from-transparent via-white/65 to-transparent group-hover:animate-[gold-shine_1.2s_ease-in-out] dark:via-sky-200/15"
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
            className={`relative bg-gradient-to-r bg-clip-text text-3xl font-extrabold tracking-tight text-transparent transition-colors duration-300 sm:text-5xl ${meta.heroTitle}`}
          >
            REACT LEARNING
          </h1>
        </div>
      </div>

      <HomeLinks />
    </div>
  )
}

export default Home
