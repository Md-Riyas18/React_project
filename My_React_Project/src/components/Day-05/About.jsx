import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
  const a = useNavigate()

  return (
    <div className="bg-gray-100 min-h-[420px] flex flex-col">
      <div className="flex justify-between items-center pt-6 px-6 gap-4">
        <button
          type="button"
          onClick={() => a(-1)}
          className="bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-900 transition duration-300 shadow-md active:scale-95"
        >
          ← Back
        </button>

        <button
          type="button"
          onClick={() => a('/day-05')}
          className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-900 transition duration-300 shadow-md active:scale-95"
        >
          Next →
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center px-6 py-12 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-900">
          About Us
        </h1>

        <p className="text-gray-600 text-lg mt-4">
          Infotech provides quality technology education.
        </p>
      </div>
    </div>
  )
}

export default About
