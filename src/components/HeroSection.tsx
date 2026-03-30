import React from 'react'
import { useTheme } from '../ThemeContext'

const HeroSection: React.FC = () => {
  const { theme } = useTheme()

  return (
    <section className={`theme-${theme}`} style={{ padding: '40px 16px', textAlign: 'center' }}>
      <h2>Welcome to My Website</h2>
      <p style={{ maxWidth: 720, margin: '12px auto' }}>
        This is a simple personal website created with React and TypeScript. Use
        this space to introduce yourself and highlight what you do.
      </p>
    </section>
  )
}

export default HeroSection
