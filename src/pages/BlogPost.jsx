import { Link, useParams } from 'react-router-dom'
import { blogs } from '../data/content'
import { Banner, Gallery } from '../components/Blocks'
import Shot from '../components/Shot'
import NotFound from './NotFound'
export default function BlogPost() {
  const b = blogs.find(x => x.slug === useParams().slug)
  if (!b) return <NotFound />
  return (<>
    <Banner title={b.title} text={b.cat} />
    <section className="article"><Shot src={b.image} label={b.cat} sub={b.title} />{b.body.map(p => <p key={p}>{p}</p>)}
      {b.extra && <Gallery items={b.extra.map((src, i) => ({ src, title: `Lettering example ${i + 1}` }))} />}
      <Link className="btn" to="/blogs">Back to blogs</Link></section>
  </>)
}
