import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <nav className="bg-blue-900 text-white shadow-lg rounded-t-xl">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
        {/* Title */}
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-wide">
            Non-Primitive Rendering
          </h1>
          <p className="text-blue-200 text-sm">
            React Learning Project
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-2 sm:gap-3">
          <Link
            to="/day-07"
            className="px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition text-sm sm:text-base"
          >
            Home
          </Link>

          <Link
            to="/day-07/arr"
            className="px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition text-sm sm:text-base"
          >
            Arr
          </Link>

          <Link
            to="/day-07/obj"
            className="px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition text-sm sm:text-base"
          >
            Obj
          </Link>

          <Link
            to="/day-07/arrofobj"
            className="px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition text-sm sm:text-base"
          >
            Arr Of Obj
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
