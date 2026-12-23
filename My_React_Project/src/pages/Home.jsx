import HomeLinks from '../links/HomeLinks'

const Home = () => {
  return (
    <div className="space-y-8">
      {/* Frosted Winter Hero */}
      <div className="relative overflow-hidden rounded-2xl border border-sky-200/25 bg-white/10 p-6 text-center shadow-2xl shadow-slate-950/40 backdrop-blur-xl sm:p-10">
        {/* Subtle Snow Frost Cap */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-sky-200/80 to-transparent"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute left-6 top-5 hidden text-2xl text-sky-200/40 sm:block"
          aria-hidden="true"
        >
          ❄
        </span>
        <span
          className="pointer-events-none absolute bottom-5 right-6 hidden text-3xl text-cyan-200/30 sm:block"
          aria-hidden="true"
        >
          ❅
        </span>

        <h1 className="bg-gradient-to-r from-white via-sky-100 to-cyan-200 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl">
          REACT LEARNING
        </h1>
      </div>

      <HomeLinks />
    </div>
  )
}

export default Home
