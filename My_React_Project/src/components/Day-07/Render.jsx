import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'

const Render = () => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <NavBar />
      <Outlet />
    </div>
  )
}

export default Render
