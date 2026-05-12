import { useEffect } from 'react'

export default function Modal({ cat, onClose }) {
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  if (!cat) return null

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="닫기">✕</button>
        <img src={cat.url} alt={cat.name} className="modal-img" />
        <div className="modal-info">
          <h2>{cat.name}</h2>
          <p>{cat.mood}</p>
          <span className="badge">{cat.breed}</span>
        </div>
      </div>
    </div>
  )
}
