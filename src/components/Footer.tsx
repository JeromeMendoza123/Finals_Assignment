import React from 'react'
import { useTheme } from '../ThemeContext'

const Footer: React.FC = () => {
  const { theme } = useTheme()
  const year = new Date().getFullYear()
  return (
    <footer className={`theme-${theme}`} style={{ padding: '20px', textAlign: 'center', marginTop: '32px' }}>
      <small>© {year} Your Name</small>
    </footer>
  )
}

export default Footer
