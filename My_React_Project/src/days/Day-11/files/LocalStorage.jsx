import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const LocalStorage = () => {
  const [datas, setDatas] = useState({
    username: '',
    useremail: '',
    userpassword: '',
  })
  const [error, setError] = useState('')
  const nav = useNavigate()

  const HandleInput = (e) => {
    setError('')
    setDatas({ ...datas, [e.target.name]: e.target.value })
  }

  const HandleForm = (e) => {
    e.preventDefault()
    if (
      datas.username.trim() === '' ||
      datas.useremail.trim() === '' ||
      datas.userpassword.trim() === ''
    ) {
      setError('Please fill in all fields.')
      return
    }

    const details = JSON.parse(localStorage.getItem('UserDetails')) || []
    const alreadyExists = details.some(
      (u) => u.useremail.toLowerCase() === datas.useremail.trim().toLowerCase(),
    )
    if (alreadyExists) {
      setError('This email is already registered. Please login instead.')
      return
    }

    const copy = {
      id: Date.now(),
      username: datas.username.trim(),
      useremail: datas.useremail.trim(),
      userpassword: datas.userpassword,
    }
    details.push(copy)
    localStorage.setItem('UserDetails', JSON.stringify(details))
    setDatas({ username: '', useremail: '', userpassword: '' })
    nav('/day-11/login')
  }

  return (
    <div className="flex items-center justify-center py-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
            📝
          </div>
          <h1 className="text-2xl font-extrabold text-slate-800">Register</h1>
          <p className="mt-1 text-sm text-slate-500">
            Save your account details in localStorage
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
              Full Name
            </label>
            <input
              type="text"
              name="username"
              onChange={HandleInput}
              value={datas.username}
              placeholder="Enter The Name"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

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
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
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
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-xl bg-blue-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98]"
          >
            Register Account
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link
            to="/day-11/login"
            className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  )
}

export default LocalStorage
