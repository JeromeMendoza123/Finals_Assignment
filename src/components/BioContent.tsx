import React from 'react'
import { useTheme } from '../ThemeContext'

const BioContent: React.FC = () => {
  const { theme } = useTheme()

  return (
    <section className={`theme-${theme}`} style={{ padding: '24px 16px', maxWidth: 800, margin: '0 auto' }}>
      <h2>About Me</h2>
      <p>
        I am a software developer with a passion for building clean,
        user-friendly web applications. I enjoy working across the stack,
        focusing on creating accessible and performant user interfaces.
      </p>
      <p>
        Outside of programming, I like reading, hiking, and experimenting
        with new technologies. I enjoy contributing to small open-source
        projects and learning from developer communities.
      </p>
    </section>
  )
}

export default BioContent
