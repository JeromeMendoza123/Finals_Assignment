import React from 'react'
import { useTheme } from '../ThemeContext'
import './modal.css'

type ModalProps = {
  open: boolean
  title?: string
  onClose: () => void
  children?: React.ReactNode
}

const Modal: React.FC<ModalProps> = ({ open, title, onClose, children }) => {
  const { theme } = useTheme()

  if (!open) return null

  return (
    <div className="modal-overlay">
      <div className={`modal-content theme-${theme}`} role="dialog" aria-modal="true">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div style={{ marginTop: 12 }}>{children}</div>
      </div>
    </div>
  )
}

export default Modal
