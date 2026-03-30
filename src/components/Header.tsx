import React from 'react'
import { useTheme } from '../ThemeContext'

const Header: React.FC = () => {
  const { theme } = useTheme()

  return (
    <header className={`theme-${theme}`} style={{ padding: '24px 16px', textAlign: 'center' }}>
      <h1>My Personal Website</h1>
    </header>
  )
}

export default Header
