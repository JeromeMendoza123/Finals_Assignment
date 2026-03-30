import React, { useState } from 'react'
import { useTheme } from '../ThemeContext'

const ContactForm: React.FC = () => {
  const { theme } = useTheme()
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Submission logic can be added later
    setName('')
    setMessage('')
    alert('Form submission is not wired yet; this is a placeholder.')
  }

  return (
    <form className={`theme-${theme}`} onSubmit={handleSubmit} style={{ maxWidth: 640, margin: '0 auto' }}>
      <div style={{ marginBottom: 12 }}>
        <label htmlFor="name">Name</label>
        <br />
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
        />
      </div>
      <div style={{ marginBottom: 12 }}>
        <label htmlFor="message">Message</label>
        <br />
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={6}
          style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
        />
      </div>
      <button type="submit">Submit</button>
    </form>
  )
}

export default ContactForm
