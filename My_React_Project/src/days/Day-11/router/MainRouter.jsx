import { Outlet } from 'react-router-dom'
import Navbar from '../component/Navbar'

const MainRouter = () => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <Navbar />
      <div className="min-h-[440px] bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/50 p-4 sm:p-8">
        <Outlet />
      </div>
    </div>
  )
}

export default MainRouter
