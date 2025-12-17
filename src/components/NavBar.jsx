import React from 'react'
import Logo from '../image.png'

function NavBar() {
  return (
    <div className="flex items-center gap-5 border-b border-black p-2">
      <img className="w-16 h-10" src={Logo} alt="Logo" />
      <a
        href="/"
        className="text-lg font-bold text-blue-600 no-underline font-sans"
      >
        Home
      </a>
      <a
        href="/WatchList"
        className="text-lg font-bold text-blue-600 no-underline font-sans"
      >
        WatchList
      </a>
    </div>
  )
}

export default NavBar
