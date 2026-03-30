import React from 'react'

const Footer: React.FC = () => {
  const year = new Date().getFullYear()
  return (
    <footer style={{ padding: '20px', textAlign: 'center', marginTop: '32px' }}>
      <small>© {year} Your Name</small>
    </footer>
  )
}

export default Footer
