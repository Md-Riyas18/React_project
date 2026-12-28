import { Link } from 'react-router-dom'

const Home = () => {
  const registeredUsers = JSON.parse(localStorage.getItem('UserDetails')) || []
  const activeUser = JSON.parse(localStorage.getItem('isActive'))

  return (
    <div className="mx-auto max-w-2xl space-y-6 py-4 text-center">
      <div className="rounded-2xl border border-blue-100 bg-white p-8 shadow-sm">
        <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
          localStorage Auth Flow
        </span>
        <h1 className="mt-4 text-3xl font-extrabold text-slate-800 sm:text-4xl">
          Welcome to Auth App
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-slate-500 sm:text-base">
          Register an account, log in with your email and password, and view your saved session on the Dashboard — powered by browser localStorage.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/day-11/register"
            className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
          >
            Create Account (Register)
          </Link>
          <Link
            to="/day-11/login"
            className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-95"
          >
            Sign In (Login)
          </Link>
          {activeUser && (
            <Link
              to="/day-11/dashboard"
              className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95"
            >
              Go to Dashboard
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Registered Users
          </p>
          <p className="mt-1 text-3xl font-extrabold text-blue-700">
            {registeredUsers.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Session Status
          </p>
          <p
            className={`mt-1 text-xl font-bold ${
              activeUser ? 'text-emerald-600' : 'text-slate-500'
            }`}
          >
            {activeUser ? `Logged in as ${activeUser.username}` : 'Not Logged In'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home
