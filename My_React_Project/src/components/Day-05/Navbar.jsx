import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
      <div className="flex flex-wrap justify-between items-center gap-4 bg-violet-500 text-white px-6 sm:px-10 py-5 shadow-lg rounded-t-xl">
        <div className="text-2xl font-bold tracking-wide">
          Infotech
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center gap-6 sm:gap-10 text-base sm:text-lg font-medium">
          <Link to="/day-05" className="hover:text-yellow-300 transition duration-300">
            Home
          </Link>

          <Link to="/day-05/contact" className="hover:text-yellow-300 transition duration-300">
            Contact
          </Link>

          <Link to="/day-05/about" className="hover:text-yellow-300 transition duration-300">
            About
          </Link>
        </div>
      </div>
    </>
  )
}

export default Navbar
