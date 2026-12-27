import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const nav = useNavigate()

  return (
    <div className="bg-blue-50 min-h-[420px] flex flex-col">
      <div className="flex justify-end items-center pt-6 px-6">
        <button
          type="button"
          onClick={() => nav('/day-05/contact')}
          className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-900 transition duration-300 shadow-md active:scale-95"
        >
          Next →
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center px-6 py-12 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-900">
          Welcome to Infotech
        </h1>

        <p className="text-gray-600 text-lg mt-4">
          Learn Technology and Build Your Future.
        </p>

        <button
          type="button"
          onClick={() => nav('/day-05/contact')}
          className="bg-blue-900 text-white px-6 py-3 rounded-lg mt-6 hover:bg-blue-700 transition"
        >
          Get Started
        </button>
      </div>
    </div>
  )
}

export default Home
