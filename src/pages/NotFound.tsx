import React from 'react'
import { Link } from 'react-router-dom'

const NotFound: React.FC = () => {
  return (
    <div style={{ padding: '40px 16px', textAlign: 'center' }}>
      <h2>404 - Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <p>
        <Link to="/">Go back to Home</Link>
      </p>
    </div>
  )
}

export default NotFound
