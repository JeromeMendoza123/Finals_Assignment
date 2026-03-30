import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTheme } from '../ThemeContext'
import Modal from './Modal'

type FormValues = {
  name: string
  message: string
}

const ContactForm: React.FC = () => {
  const { theme } = useTheme()
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>()
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState<FormValues | null>(null)

  const onSubmit = (data: FormValues) => {
    setSubmitted(data)
    setOpen(true)
    reset()
  }

  return (
    <div>
      <form className={`theme-${theme}`} onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: 640, margin: '0 auto' }}>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="name">Name</label>
          <br />
          <input
            id="name"
            {...register('name', { required: true })}
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
          />
          {errors.name && <div style={{ color: 'red' }}>Name is required</div>}
        </div>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="message">Message</label>
          <br />
          <textarea
            id="message"
            {...register('message', { required: true })}
            rows={6}
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
          />
          {errors.message && <div style={{ color: 'red' }}>Message is required</div>}
        </div>

        <button type="submit">Submit</button>
      </form>

      <Modal open={open} title="Submitted Message" onClose={() => setOpen(false)}>
        {submitted ? (
          <div>
            <p><strong>Name:</strong> {submitted.name}</p>
            <p><strong>Message:</strong></p>
            <p>{submitted.message}</p>
          </div>
        ) : (
          <p>No data</p>
        )}
      </Modal>
    </div>
  )
}

export default ContactForm
