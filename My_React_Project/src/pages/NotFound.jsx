import { Link } from 'react-router-dom'
import { Icon } from '../components/common/Icons'

const NotFound = () => {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-white/85 bg-white/70 p-8 text-center shadow-[0_16px_38px_rgba(15,23,42,0.09)] sm:bg-white/50 sm:backdrop-blur-md dark:border-sky-200/25 dark:bg-slate-900/55 dark:shadow-2xl dark:shadow-slate-950/40 dark:sm:bg-white/10">
      <div className="mb-2 text-3xl text-sky-500 dark:text-sky-300" aria-hidden="true">
        ❄
      </div>
      <div className="bg-gradient-to-r from-slate-900 via-sky-600 to-indigo-600 bg-clip-text text-6xl font-extrabold text-transparent dark:from-sky-200 dark:via-white dark:to-cyan-300">
        404
      </div>
      <h1 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">Page Not Found</h1>
      <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-sky-100/75">
        The route you visited drifted off into the December snow. Return home to explore your React practice projects.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/95 bg-white/85 px-5 py-2.5 text-sm font-semibold text-sky-700 shadow-[0_6px_18px_rgba(56,189,248,0.2)] active:scale-95 hover:bg-white dark:border-sky-300/40 dark:bg-gradient-to-r dark:from-sky-400 dark:via-cyan-300 dark:to-sky-400 dark:text-slate-950 dark:shadow-none"
      >
        <Icon name="home" className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound
