import React from 'react'

const HeroSection: React.FC = () => {
  return (
    <section style={{ padding: '40px 16px', textAlign: 'center' }}>
      <h2>Welcome to My Website</h2>
      <p style={{ maxWidth: 720, margin: '12px auto' }}>
        This is a simple personal website created with React and TypeScript. Use
        this space to introduce yourself and highlight what you do.
      </p>
    </section>
  )
}

export default HeroSection
