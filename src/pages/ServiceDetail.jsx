import { Link, useParams } from 'react-router-dom'
import { services } from '../data/content'
import { Banner, Gallery } from '../components/Blocks'
import NotFound from './NotFound'
export default function ServiceDetail() {
  const { slug } = useParams()
  const s = services.find(x => x.slug === slug)
  if (!s) return <NotFound />
  return (<>
    <Banner title={s.title} text={s.intro} />
    <section><h2>Styles and services</h2><dl>{s.points.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></section>
    <section><h2>Gallery</h2><Gallery key={s.slug} items={s.gallery} /></section>
    <section><Link className="btn" to="/contact">Ask about {s.title}</Link></section>
  </>)
}
