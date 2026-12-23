import { useState } from 'react'
import { Link } from 'react-router-dom'
import { blogs } from '../data/content'
import { Banner } from '../components/Blocks'
import Shot from '../components/Shot'
export default function Blogs() {
  const [cat, setCat] = useState('All')
  return (<>
    <Banner title="Blogs" text="Practical notes on signs, screens and building fronts." />
    <section>
      <div className="chips">{['All', ...blogs.map(b => b.cat)].map(c => <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}</div>
      {blogs.filter(b => cat === 'All' || b.cat === cat).map(b =>
        <article className="split post" key={b.slug}><Shot src={b.image} label={b.cat} sub={b.title} />
          <div><h2>{b.title}</h2><p>{b.short}</p><Link className="btn" to={`/blogs/${b.slug}`}>Read more</Link></div></article>)}
    </section>
  </>)
}
