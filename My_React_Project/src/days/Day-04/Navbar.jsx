import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
      <div className="flex flex-wrap justify-between items-center gap-4 bg-blue-800 text-white px-6 sm:px-8 py-4 shadow-md rounded-t-xl">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold">STUDENT LOGO</h1>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-8 text-sm sm:text-base">
          <Link to="/day-04" className="hover:text-yellow-300 transition">Home</Link>
          <Link to="/day-04/students" className="hover:text-yellow-300 transition">Students</Link>
          <Link to="/day-04/about" className="hover:text-yellow-300 transition">About</Link>
          <Link to="/day-04/contact" className="hover:text-yellow-300 transition">Contact</Link>
          <Link to="/day-04/login" className="hover:text-yellow-300 transition">Login</Link>
        </div>
      </div>
    </>
  )
}

export default Navbar
