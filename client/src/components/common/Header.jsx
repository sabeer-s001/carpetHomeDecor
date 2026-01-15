import React from 'react'
import Topbar from '../Layout/Topbar.jsx'
import Navbar from './Navbar.jsx'

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full shadow-sm">
      <Topbar />
      <Navbar />
    </header>
  )
}

export default Header
