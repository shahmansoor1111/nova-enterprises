import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { services } from '../data/content'
import Shot from './Shot'
import './ServiceSlider.css'

const total = services.length
const DELAY = 4000

export default function ServiceSlider() {
  const [index, setIndex] = useState(0)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const startX = useRef(null)
  const paused = false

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
      onPointerEnter={e => e.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={e => setFocus(e.target.matches(':focus-visible'))}
      onBlur={() => setFocus(false)}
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
                <Link className="btn" to={`/services/${s.slug}`}>Explore {s.title}</Link></div>
              <div className="shots">{s.gallery.slice(-3).reverse().map(p =>
                <Shot key={p.src} src={p.src} label={s.title} sub={p.title} />)}</div>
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
    </div>
  )
}