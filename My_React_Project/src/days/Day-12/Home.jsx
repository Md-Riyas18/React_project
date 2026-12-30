import { Link } from 'react-router-dom'

const DAY12_PAGES = [
  {
    to: '/day-12/counter',
    icon: '🔢',
    badge: 'useEffect',
    title: 'Counter',
    description:
      'Increment a counter and log every updated count value using useEffect with [count] dependency.',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    to: '/day-12/state',
    icon: '⚡',
    badge: 'setInterval',
    title: 'State Interval',
    description:
      'Start an automatic counter that increments every 1.6 seconds with safe cleanup and reset.',
    color: 'from-violet-500 to-purple-600',
  },
  {
    to: '/day-12/timer',
    icon: '⏱️',
    badge: 'Cleanup',
    title: 'Live Timer',
    description:
      'Auto-running timer that updates every second on mount and clears the interval on unmount.',
    color: 'from-emerald-500 to-teal-600',
  },
]

const Home = () => {
  return (
    <div className="mx-auto max-w-4xl space-y-6 py-2">
      <div className="rounded-2xl border border-blue-100 bg-white p-6 text-center shadow-sm sm:p-8">
        <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
          Day-12 • Nested Router
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-800 sm:text-4xl">
          useEffect &amp; Timer Practice
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-500 sm:text-base">
          Explore Counter, Interval State, and Live Timer using React hooks and nested routing.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {DAY12_PAGES.map((page) => (
          <Link
            key={page.to}
            to={page.to}
            className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${page.color} text-xl text-white shadow-sm`}
                >
                  <span aria-hidden="true">{page.icon}</span>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-600">
                  {page.badge}
                </span>
              </div>

              <h2 className="mt-4 text-lg font-bold text-slate-800 group-hover:text-blue-700">
                {page.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                {page.description}
              </p>
            </div>

            <div className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 group-hover:gap-2 transition-all">
              Open {page.title} <span aria-hidden="true">→</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home
