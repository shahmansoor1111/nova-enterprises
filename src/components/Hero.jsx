import { homeImages } from '../assets/images'

export default function Hero() {
  return (
    <section className="front">
      <img src={homeImages.heroDay} alt="Shahab Islam General Hospital front elevation" />
      <div className="front-copy">
        <h1>Nova Enterprises</h1>
         <p>Nova Enterprises designs, builds and installs sign boards, ACP elevations, SMD screens and large-format digital printing for all businesses . From 3D acrylic, stainless steel and channel letters to bright LED displays and eye-catching prints, we turn your brand into something people notice. Visit our Peshawar office or call us to talk through your project.</p>
      </div>
    </section>
  )
}