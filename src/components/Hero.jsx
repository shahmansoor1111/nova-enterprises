import { Link } from 'react-router-dom'
import './Hero.css'

export default function Hero() {
  return (
    <div className="hero2">
      <div className="hero2-copy">
        <p className="hero2-tag">Signage &amp; advertising in Peshawar</p>
        <h1>Nova <span>Enterprises</span></h1>
        <p className="hero2-text">Nova Enterprises designs, builds and installs sign boards, ACP elevations, SMD screens and large-format digital printing for all businesses. From 3D acrylic, stainless steel and channel letters to bright LED displays and eye-catching prints, we turn your brand into something people notice. Visit our Peshawar office or call us to talk through your project.</p>
        <div className="hero2-actions">
          <Link to="/contact">Get a quote</Link>
          <Link to="/services">Our services</Link>
        </div>
      </div>
      <div className="hero2-media">
        <div className="hero2-frame">
          <img src="/img/hero-day.jpg" alt="Nova Enterprises signage, SMD screens and petrol pump branding in Peshawar" />
          <img className="night" src="/img/hero-night.jpg" alt="" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}