import { Link } from 'react-router-dom'
import { company } from '../data/content'
import Hero from '../components/Hero'
import { homeImages } from '../assets/images'
import { ServiceList, AboutBlock, ContactBlock } from '../components/Blocks'

const work = homeImages.recentWork

export default function Home() {
  return (<>
    <Hero />
    <section className="statement"><h2>Signs, facades, screens and print. Made in Peshawar.</h2><p>{company.about}</p></section>
    <section><h2>What we build</h2><ServiceList />
      <p>We also offer {company.others.join(', ').toLowerCase()}. <Link to="/contact">Ask us about them</Link>.</p></section>
    <section className="street" aria-labelledby="recent-title">
  <div className="street-head">
    <h2 id="recent-title">Recently Completed Projects</h2>
    <p>Signs, facades and lettering we have delivered for businesses like yours.</p>
  </div>
      {[work, [...work].reverse()].map((row, r) =>
        <div className="lane" key={r}><div>{[...row, ...row].map(({ src, title }, i) =>
          <figure key={i} aria-hidden={i >= row.length}><img src={src} alt={title} /><figcaption>{title}</figcaption></figure>)}</div></div>)}
    </section>

    <AboutBlock />
    <ContactBlock />
  </>)
}
