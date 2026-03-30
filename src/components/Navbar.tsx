import React from 'react'
import { NavLink } from 'react-router-dom'
import './navbar.css'

const Navbar: React.FC = () => {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="site-title">My Personal Website</div>
        <ul className="nav-links">
          <li>
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active-link' : '')}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'active-link' : '')}>
              About Me
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active-link' : '')}>
              Contact Me
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
