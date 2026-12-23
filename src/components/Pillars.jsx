import { useEffect, useRef, useState } from 'react'
import { company } from '../data/content'

const icons = {
  Mission: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  Values: <path d="M6 3h12l4 6-10 12L2 9l4-6zM2 9h20" />,
  Vision: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
}

function Card({ title, i, children }) {
  return (
    <article className="pillar" style={{ '--i': i }}>
      <span className="picon">
        <svg viewBox="0 0 24 24" aria-hidden="true">{icons[title]}</svg>
      </span>
      <h2>{title}</h2>
      {children}
    </article>
  )
}

export default function Pillars() {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect() }
    }, { threshold: 0.1 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} className={seen ? 'pillars in' : 'pillars'}>
      <Card title="Mission" i={0}>
        <p>{company.mission}</p>
      </Card>
      <Card title="Values" i={1}>
        <ul>
          {company.values.map((v, n) => (
            <li key={v} style={{ '--n': n }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>
              {v}
            </li>
          ))}
        </ul>
      </Card>
      <Card title="Vision" i={2}>
        {company.vision.split('\n\n').map(t => <p key={t}>{t}</p>)}
      </Card>
    </section>
  )
}