import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { services } from '../data/content'
import './ServicesMenu.css'

export default function ServicesMenu({ open, onClose }) {
  // Close on Escape or on a click outside the menu
  useEffect(() => {
    if (!open) return
    const key = e => { if (e.key === 'Escape') onClose() }
    const outside = e => { if (!e.target.closest('.svc-panel, .svc-trigger')) onClose() }
    document.addEventListener('keydown', key)
    document.addEventListener('pointerdown', outside)
    return () => {
      document.removeEventListener('keydown', key)
      document.removeEventListener('pointerdown', outside)
    }
  }, [open, onClose])

  return (
    <div id="services-menu" className={open ? 'svc-panel open' : 'svc-panel'}>
      <div className="svc-head">
        <strong>Our Services</strong>
        <Link to="/services" onClick={onClose}>View all →</Link>
      </div>
      <ul className="svc-grid">
        {services.map((s, i) => (
          <li key={s.slug} style={{ '--i': i }}>
            <Link className="svc-item" to={`/services/${s.slug}`} onClick={onClose}>
              <img src={s.gallery[s.gallery.length - 1].src} alt="" loading="lazy" />
              <span>
                <b>{s.title}</b>
                <small>{s.short}</small>
              </span>
              <i aria-hidden="true">→</i>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
