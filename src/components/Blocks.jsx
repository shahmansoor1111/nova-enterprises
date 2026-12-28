import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { services, team, company } from '../data/content'
import SignPreview from './SignPreview'
import Pillars from './Pillars'
import { aboutImages, teamImages } from '../assets/images'
import Shot from './Shot'
import ServiceSlider from './ServiceSlider'

export const Banner = ({ title, text }) => <section className="banner"><h1>{title}</h1>{text && <p>{text}</p>}</section>

export const ServiceList = () => <ServiceSlider />

export function Gallery({ items }) {
  const [i, setI] = useState(null)
  const step = d => setI(v => (v + d + items.length) % items.length)
  useEffect(() => {
    if (i === null) return
    const key = e => { if (e.key === 'Escape') setI(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  }, [i])
  return (<>
    <div className="gallery">{items.map((p, n) =>
      <button key={p.src} onClick={() => setI(n)}><img src={p.src} alt={p.title} loading="lazy" /><span>{p.title}</span></button>)}
    </div>
    {i !== null && <div className="lightbox" role="dialog" aria-label={items[i].title}>
      <img key={i} src={items[i].src} alt={items[i].title} />
      <p>{items[i].title}</p>
      <div><button onClick={() => step(-1)}>Previous</button><button onClick={() => setI(null)}>Close</button><button onClick={() => step(1)}>Next</button></div>
    </div>}
  </>)
}

export const AboutBlock = () => (<>
  <section className="split"><div><h2>About us:</h2><p>{company.about}</p>
    </div>
    <Shot src={aboutImages.building} label="Acrylic-letters" sub="Habibi rooftop sign" /></section>
  <section className="boss">
    <h2>About CEO</h2>
    <div className="poster">
      <span className="word left" aria-hidden="true">NOVA</span>
      <span className="word right" aria-hidden="true">CEO</span>
      <img src={teamImages.ceo} alt={company.ceo} />
      {['ACP', 'SMD', '3D', 'Print'].map((t, i) =>
        <span key={t} className={`tile t${i}`} aria-hidden="true">{t}</span>)}
      <strong>{company.ceo}</strong>
    </div>
    <p>{company.ceoNote}</p>
  </section>
  <SignPreview />
  <Pillars />
</>)

export const ContactBlock = () => (
  <section id="contact"><h2>Talk to us</h2>
    <div className="team">{team.map(p =>
      <a key={p.role}><span>{p.role}</span><h3>{p.name}</h3>
  <b role="link" tabIndex={0} title={`WhatsApp ${p.name}`}
    onClick={() => window.open(`https://wa.me/${p.phone.replace(/\D/g, '').replace(/^0/, '92')}`, '_blank', 'noopener')}
    onKeyDown={e => e.key === 'Enter' && e.currentTarget.click()}>{p.phone}</b></a>)}</div>

  </section>
)
