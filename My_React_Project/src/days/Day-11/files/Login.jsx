import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {
  const [datas, setDatas] = useState({ useremail: '', userpassword: '' })
  const [error, setError] = useState('')
  const nav = useNavigate()

  const HandleInput = (e) => {
    setError('')
    setDatas({ ...datas, [e.target.name]: e.target.value })
  }

  const HandleForm = (e) => {
    e.preventDefault()
    if (datas.useremail.trim() === '' || datas.userpassword.trim() === '') {
      setError('Please fill in all fields.')
      return
    }

    const details = JSON.parse(localStorage.getItem('UserDetails')) || []
    const finding = details.find(
      (u) =>
        u.useremail.toLowerCase() === datas.useremail.trim().toLowerCase() &&
        u.userpassword === datas.userpassword,
    )

    if (!finding) {
      setError('Invalid email or password. Please check or register first.')
      return
    }

    localStorage.setItem('isActive', JSON.stringify(finding))
    setDatas({ useremail: '', userpassword: '' })
    nav('/day-11/dashboard')
  }

  return (
    <div className="flex items-center justify-center py-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-2xl">
            🔐
          </div>
          <h1 className="text-2xl font-extrabold text-slate-800">Login</h1>
          <p className="mt-1 text-sm text-slate-500">
            Sign in with your registered email &amp; password
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={HandleForm} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Email Address
            </label>
            <input
              type="email"
              name="useremail"
              onChange={HandleInput}
              value={datas.useremail}
              placeholder="Enter The Email"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Password
            </label>
            <input
              type="password"
              name="userpassword"
              onChange={HandleInput}
              value={datas.userpassword}
              placeholder="Enter The Password"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.98]"
          >
            Login
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500">
          Don&apos;t have an account?{' '}
          <Link
            to="/day-11/register"
            className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
          >
            Register here
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login
