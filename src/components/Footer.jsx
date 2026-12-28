import { Link } from 'react-router-dom'
import { company, services, blogs } from '../data/content'
import { footerImages } from '../assets/images'

export default function Footer() {
  return (
    <footer className="fpage" style={{ '--footer-img': `url("${footerImages.background}")` }}>
      <div className="fcols">
        <div>
          <h4>Menu</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/blogs">Blogs</Link></li>
            <li><Link to="/contact">Contact us</Link></li>
          </ul>
          <div className="fsocial">
            <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${company.email}`} target="_blank" rel="noreferrer" aria-label="Email us on Gmail" title="Email us">
              <svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 8 8-5.500V7l-8 5.500L4 7v.500z" /></svg>
            </a>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`} target="_blank" rel="noreferrer" aria-label="Our location" title={company.address}>
              <svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" /></svg>
            </a>
            <a href={company.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" title="Facebook">
              <svg viewBox="0 0 24 24"><path d="M14 22v-8h3l.5-4H14V7.5c0-1.1.5-2 2-2h1.7V2.2C17.2 2.1 16.1 2 15 2c-3 0-5 1.8-5 5v3H7v4h3v8z" /></svg>
            </a>
          </div>
        </div>
        <div>
          <h4>Services</h4>
          <ul>{services.map(s => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul>
        </div>
        <div>
          <h4>Articles</h4>
          <ul>{blogs.map(b => <li key={b.slug}><Link to={`/blogs/${b.slug}`}>{b.title}</Link></li>)}</ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href={`https://wa.me/${company.phone.replace(/\D/g, '').replace(/^0/, '92')}`} target="_blank" rel="noreferrer" title="Chat on WhatsApp">{company.phone}</a></li>
            <li><a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${company.email}`} target="_blank" rel="noreferrer">{company.email}</a></li>

          </ul>
          <Link className="fpill" to="/contact">Send a message</Link>
        </div>
      </div>
      <div className="fbase">
        <small>© {new Date().getFullYear()} NOVA</small>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button>
      </div>
    </footer>
  )
}