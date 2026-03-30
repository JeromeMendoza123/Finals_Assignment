import React from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme, type Theme } from '../ThemeContext'
import './navbar.css'

const Navbar: React.FC = () => {
  const { theme, setTheme } = useTheme()

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value as Theme)
  }

  return (
    <nav className={`nav theme-${theme}`}>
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

        <div>
          <label htmlFor="theme-select" style={{ marginRight: 8 }}>Theme</label>
          <select id="theme-select" value={theme} onChange={handleChange}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="ocean">Ocean</option>
            <option value="forest">Forest</option>
          </select>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
