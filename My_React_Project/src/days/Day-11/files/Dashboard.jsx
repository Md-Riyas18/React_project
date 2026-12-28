import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const nav = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [showing, setShowing] = useState(() =>
    JSON.parse(localStorage.getItem('isActive')),
  )

  const handleLogout = () => {
    localStorage.removeItem('isActive')
    setShowing(null)
    nav('/day-11/login')
  }

  if (!showing) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-2xl">
          🔒
        </div>
        <h2 className="text-xl font-bold text-slate-800">Not Logged In</h2>
        <p className="mt-2 text-sm text-slate-500">
          Please login or register first to view your Dashboard details.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/day-11/login"
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Go to Login
          </Link>
          <Link
            to="/day-11/register"
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Register
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-xl font-bold uppercase">
              {showing.username?.charAt(0) || 'U'}
            </div>
            <div>
              <h1 className="text-xl font-bold">{showing.username}</h1>
              <p className="text-xs text-emerald-100">Active Session</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="cursor-pointer rounded-xl bg-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/30 active:scale-95"
          >
            Logout
          </button>
        </div>

        <div className="space-y-4 p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Username
            </p>
            <h2 className="mt-1 text-lg font-bold text-slate-800">
              {showing.username}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Email Address
            </p>
            <p className="mt-1 break-all text-base font-semibold text-slate-800">
              {showing.useremail}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Password
              </p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-800">
                {showPassword
                  ? showing.userpassword
                  : '•'.repeat(Math.max(showing.userpassword?.length || 6, 6))}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
