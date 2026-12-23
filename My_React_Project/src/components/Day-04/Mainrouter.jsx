import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

const Mainrouter = () => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <Navbar />
      <div className="p-6 min-h-[240px]">
        <Outlet />
      </div>
    </div>
  )
}

export default Mainrouter
