import React from 'react'
import Header from '../components/Header'
import ContactForm from '../components/ContactForm'
import Footer from '../components/Footer'

const Contact: React.FC = () => {
  return (
    <div>
      <Header />
      <section style={{ padding: '12px 16px' }}>
        <h2>Contact Me</h2>
        <ContactForm />
      </section>
      <Footer />
    </div>
  )
}

export default Contact
