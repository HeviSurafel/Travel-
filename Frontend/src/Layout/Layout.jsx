import React from 'react'
import Navbar from '../Components/Navbar'
import { Outlet } from 'react-router-dom'
function Layout() {
  return (
    <div className='flex flex-col h-screen'>
      <Navbar />
      <Outlet />
    </div>
  )
}

export default Layout
