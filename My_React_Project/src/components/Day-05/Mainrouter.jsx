import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

const Mainrouter = () => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <Navbar />
      <Outlet />
    </div>
  )
}

export default Mainrouter
