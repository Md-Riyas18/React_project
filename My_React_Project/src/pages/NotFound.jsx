import { Link } from 'react-router-dom'
import { Icon } from '../components/common/Icons'

const NotFound = () => {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-white/80 bg-white/35 p-8 text-center shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.98),0_20px_50px_rgba(15,23,42,0.10)] backdrop-blur-2xl backdrop-saturate-150 dark:border-sky-200/25 dark:bg-white/10 dark:shadow-2xl dark:shadow-slate-950/40">
      <div className="mb-2 text-3xl text-sky-500 dark:text-sky-300" aria-hidden="true">
        ❄
      </div>
      <div className="bg-gradient-to-r from-slate-900 via-sky-600 to-indigo-600 bg-clip-text text-6xl font-extrabold text-transparent dark:from-sky-200 dark:via-white dark:to-cyan-300">
        404
      </div>
      <h1 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">Page Not Found</h1>
      <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-sky-100/75">
        The route you visited drifted off into the December snow. Return home to explore Day-01 to Day-09.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/95 bg-white/65 px-5 py-2.5 text-sm font-semibold text-sky-700 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_8px_22px_rgba(56,189,248,0.22)] backdrop-blur-xl transition hover:bg-white/90 hover:text-indigo-700 dark:border-sky-300/40 dark:bg-gradient-to-r dark:from-sky-400 dark:via-cyan-300 dark:to-sky-400 dark:text-slate-950 dark:shadow-sky-400/25"
      >
        <Icon name="home" className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound
