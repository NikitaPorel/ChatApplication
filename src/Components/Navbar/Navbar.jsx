import React from 'react'
import "./Navbar.css"

const Navbar = () => {
  return (
    <div className='navbar'>
      <span className="logo">ChitChat</span>
      <div className="user">
        <img src="" alt="" />
        <span>Nikita</span>
        <button>logout</button>
      </div>
    </div>
  )
}

export default Navbar
