import { homeImages } from '../assets/images'
export default function Hero() {
  return (
    <section className="lead">
      <div className="lead-bg">
  <i className="ly day" style={{ backgroundImage: `url("${homeImages.heroDay}")` }} />
  <i className="ly night" style={{ backgroundImage: `url("${homeImages.heroNight}")` }} />
</div>
      <div className="lead-pic">
  <i className="ly day" style={{ backgroundImage: `url("${homeImages.heroDay}")` }} />
  <i className="ly night" style={{ backgroundImage: `url("${homeImages.heroNight}")` }} />
</div>
      <div className="lead-pic lead-tip" aria-hidden="true">
  <div className="tipclip">
    <i className="ly day" style={{ backgroundImage: `url("${homeImages.heroDay}")` }} />
    <i className="ly night" style={{ backgroundImage: `url("${homeImages.heroNight}")` }} />
  </div>
</div>
<div className="lead-copy">
        <h1>Nova Enterprises</h1>
        <p>Nova Enterprises designs, builds and installs sign boards, ACP elevations, SMD screens and large-format digital printing for all businesses . From 3D acrylic, stainless steel and channel letters to bright LED displays and eye-catching prints, we turn your brand into something people notice. Visit our Peshawar office or call us to talk through your project.</p>
      </div>
    </section>
  )
}