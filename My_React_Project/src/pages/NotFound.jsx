import { Link } from 'react-router-dom'
import { Icon } from '../components/common/Icons'

const NotFound = () => {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-sky-200/25 bg-white/10 p-8 text-center shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
      <div className="mb-2 text-3xl text-sky-300" aria-hidden="true">
        ❄
      </div>
      <div className="bg-gradient-to-r from-sky-200 via-white to-cyan-300 bg-clip-text text-6xl font-extrabold text-transparent">
        404
      </div>
      <h1 className="mt-3 text-2xl font-bold text-white">Page Not Found</h1>
      <p className="mt-2 max-w-md text-sm text-sky-100/75">
        The route you visited drifted off into the December snow. Return home to explore Day-01 to Day-09.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-400/25 transition hover:from-sky-300 hover:to-cyan-200"
      >
        <Icon name="home" className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound
