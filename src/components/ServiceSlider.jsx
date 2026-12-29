import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { services } from '../data/content'
import './ServiceSlider.css'

const total = services.length
const DELAY = 3000

export default function ServiceSlider() {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(null) // { service, i } of the clicked photo
  const startX = useRef(null)
  const paused = open !== null

  useEffect(() => {
    const close = e => e.key === 'Escape' && setOpen(null)
    addEventListener('keydown', close)
    return () => removeEventListener('keydown', close)
  }, [])

  const photo = open && open.service.gallery[open.i]
  const turn = step => setOpen(o => ({ ...o, i: (o.i + step + o.service.gallery.length) % o.service.gallery.length }))

  const go = step => setIndex(i => (i + step + total) % total)

  // the timer restarts after every slide change, so a click always gets a full 3 seconds
  useEffect(() => {
    if (paused) return
    const timer = setTimeout(() => go(1), DELAY)
    return () => clearTimeout(timer)
  }, [index, paused])

  const swipeEnd = e => {
    if (startX.current === null) return
    const moved = e.clientX - startX.current
    startX.current = null
    if (Math.abs(moved) > 50) go(moved < 0 ? 1 : -1)
  }

  return (
    <div className="svc-car" role="region" aria-roledescription="carousel" aria-label="Our services"
      onKeyDown={e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}>

      <div className="svc-view"
        onPointerDown={e => { startX.current = e.clientX }}
        onPointerUp={swipeEnd}
        onPointerCancel={() => { startX.current = null }}>
        {services.map((s, n) => {
          // position relative to the active slide: -1 is left, 0 is shown, 1 is right
          const pos = ((n - index + total + Math.floor(total / 2)) % total) - Math.floor(total / 2)
          return (
            <article key={s.slug} className={`sheet s${n}${pos === 0 ? ' on' : ''}`}
              style={{ '--pos': pos }} aria-label={`${n + 1} of ${total}`}>
              <div><h3>{s.title}</h3><p>{s.short}</p>
                <ul>{s.points.map(([t]) => <li key={t}>{t}</li>)}</ul>
                <Link className="btn" to={`/services/${s.slug}`}>Explore {s.cta || s.title}</Link></div>
              <div className="shots">{s.gallery.slice(-3).reverse().map(p =>
                <figure key={p.src} className="shot" role="button" tabIndex={0} aria-label={`View ${p.title}`}
                  onClick={() => setOpen({ service: s, i: s.gallery.indexOf(p) })}
                  onKeyDown={e => e.key === 'Enter' && setOpen({ service: s, i: s.gallery.indexOf(p) })}>
                  <img src={p.src} alt={p.title} loading="lazy" style={{ objectPosition: p.pos }} />
                  <figcaption><strong>{s.title}</strong><span>{p.title}</span></figcaption>
                </figure>)}</div>
            </article>
          )
        })}
      </div>

      <button className="svc-arrow prev" onClick={() => go(-1)} aria-label="Previous service">‹</button>
      <button className="svc-arrow next" onClick={() => go(1)} aria-label="Next service">›</button>

      <div className="svc-dots">
        {services.map((s, n) =>
          <button key={s.slug} className={n === index ? 'on' : ''} onClick={() => setIndex(n)} aria-label={s.title} />)}
      </div>

      {open && createPortal(
        <div className="svc-pop" role="dialog" aria-modal="true" aria-label={photo.title} onClick={() => setOpen(null)}>
          <div onClick={e => e.stopPropagation()}>
            <button className="close" onClick={() => setOpen(null)} aria-label="Close">×</button>
            <div className="stage">
              <button onClick={() => turn(-1)} aria-label="Previous photo">‹</button>
              <img src={photo.src} alt={photo.title} />
              <button onClick={() => turn(1)} aria-label="Next photo">›</button>
            </div>
            <h3>{photo.title}</h3>
            <p>{photo.details || open.service.short} ({open.i + 1} of {open.service.gallery.length})</p>
            <div className="thumbs">{open.service.gallery.map((p, n) =>
              <button key={p.src} className={n === open.i ? 'on' : ''} onClick={() => setOpen({ ...open, i: n })} aria-label={p.title}>
                <img src={p.src} alt="" loading="lazy" />
              </button>)}</div>
            <Link className="btn" to={`/services/${open.service.slug}`}>See all {open.service.cta || open.service.title} work</Link>
          </div>
        </div>, document.body)}
    </div>
  )
}