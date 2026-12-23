import { useState } from 'react'
import { homeImages } from '../assets/images'
import { Link } from 'react-router-dom'

const fonts = [
  ['Block', "'Big Shoulders Display',Impact,sans-serif", 0.42, 900],
  ['Modern', "Montserrat,Arial,sans-serif", 0.75, 900],
  ['Luxury', "'Playfair Display',Georgia,serif", 0.65, 900],
  ['Signage', "Bungee,Impact,sans-serif", 0.8, 400],
  ['Script', "Pacifico,cursive", 0.55, 400]
]
const finishes = [
  ['Chrome', 'linear-gradient(#c9d0da,#c9d0da)', '#4a5160', '#cfe6ff'],
  ['Gold', 'linear-gradient(#e3ad30,#e3ad30)', '#6b4308', '#ffcf5a'],
  ['Crimson', 'linear-gradient(180deg,#ff9a9a,#e03b3b 55%,#b01f2a)', '#7a1018', '#ff3b3b'],
  ['Royal', 'linear-gradient(180deg,#8db3ff,#2f63e6 55%,#1b3aa8)', '#12276e', '#3d7bff'],
  ['Cyan', 'linear-gradient(180deg,#c2f4ff,#00c2f5 55%,#0080b0)', '#00506e', '#00d5ff'],
  ['Lime', 'linear-gradient(180deg,#f0ff9a,#c6ff1a 55%,#7fb200)', '#4f7000', '#c6ff1a'],
  ['Pink', 'linear-gradient(180deg,#ffbddc,#ff4fa3 55%,#c01f72)', '#7a1048', '#ff4fa3'],
  ['White', 'linear-gradient(180deg,#fff,#e6e9f2 60%,#c4c9da)', '#8c93a8', '#ffffff']
]
const looks = ['Raised 3D', 'Deep 3D', 'Backlit', 'Neon']

// sign area in % of the image: left, top, width, height. maxSize and budget are in cqw.
const views = {
  day: { src: homeImages.signPreviewDay },
  night: { src: homeImages.signPreviewNight }
}
const SIGN = { box: [12, 12.5, 76, 11.5], maxSize: 8.5, budget: 70 }
const ZMAX = 2.2

const extrude = (n, side) =>
  Array.from({ length: n }, (_, i) => `${((i + 1) * 0.011).toFixed(3)}em ${((i + 1) * 0.015).toFixed(3)}em 0 ${side}`)

export default function SignPreview() {
  const [name, setName] = useState('Your Brand')
  const [font, setFont] = useState(0)
  const [finish, setFinish] = useState(0)
  const [look, setLook] = useState(0)

  const [zoom, setZoom] = useState(1)

  const bd = SIGN
  const [bl, bt, bw, bh] = bd.box
  const text = name.trim() || 'Your Brand'
  const [, family, width, weight] = fonts[font]
  const [, face, side, glow] = finishes[finish]
  const size = Math.min(bd.maxSize, bd.budget / (Math.max(text.length, 4) * width))

  // zoom towards the sign
  const cx = bl + bw / 2, cy = bt + bh / 2
  const k = (zoom - 1) / (ZMAX - 1)
  const clamp = (v, z) => Math.min(0, Math.max((1 - z) * 100, v))
  const tx = clamp(k * (50 - ZMAX * cx), zoom)
  const ty = clamp(k * (50 - ZMAX * cy), zoom)

  let faceBg = face, sideShadow = '', sideColor = side, shadow = true
  if (look === 0) sideShadow = extrude(10, side).join(',')
  if (look === 1) sideShadow = extrude(22, side).join(',')
  if (look === 2) {
    faceBg = 'linear-gradient(180deg,#2d3150,#0b0c18)'
    sideColor = '#05060c'
    sideShadow = [...extrude(4, '#05060c'), `0 0 .12em ${glow}`, `0 0 .35em ${glow}`, `0 0 .8em ${glow}`].join(',')
  }
  if (look === 3) {
    faceBg = `linear-gradient(180deg,#fff,#fff 55%,${glow})`
    sideColor = glow
    sideShadow = [`0 0 .08em ${glow}`, `0 0 .25em ${glow}`, `0 0 .6em ${glow}`, `0 0 1.2em ${glow}`].join(',')
    shadow = false
  }
  const sheen = 'linear-gradient(105deg,#0000 42%,#ffffffaa 50%,#0000 58%)'

  const step = d => setZoom(z => Math.min(ZMAX, Math.max(1, +(z + d).toFixed(2))))

  return (
    <section className="sp2">
      <h2 className="sp2-title">Preview your brand on a building</h2>
      <div className="sp2-grid">
        <div className="scene2">
          <div className="zoomer" style={{ transform: `translate(${tx}%, ${ty}%) scale(${zoom})` }}>
            <img src={views.day.src} alt="Building in daylight" />
            <img className="night" src={views.night.src} alt="Building at night" />
            <div className="board3" style={{ left: `${bl}%`, top: `${bt}%`, width: `${bw}%`, height: `${bh}%`, transform: 'none' }}>
              <div className={`sword${shadow ? ' lift' : ''}`} style={{ fontFamily: family, fontWeight: weight, fontSize: `${size}cqw` }}>
                <span className="side" aria-hidden="true" style={{ color: sideColor, textShadow: sideShadow }}>{text}</span>
                <span className="face" style={{ backgroundImage: `${sheen}, ${faceBg}` }}>{text}</span>
              </div>
            </div>
          </div>

          <div className="zoombar">
            <button aria-label="Zoom out" disabled={zoom <= 1} onClick={() => step(-0.4)}>−</button>
            <span>{Math.round(zoom * 100)}%</span>
            <button aria-label="Zoom in" disabled={zoom >= ZMAX} onClick={() => step(0.4)}>+</button>
          </div>

        </div>

        <div className="ctl2">

          <label>Your business name
            <input value={name} maxLength={24} onChange={e => setName(e.target.value)} placeholder="Type your brand name" />
          </label>
          <Group title="Font" list={fonts.map(f => f[0])} value={font} set={setFont} />
          <Group title="Style" list={looks} value={look} set={setLook} />
          <fieldset><legend>Finish and colour: {finishes[finish][0]}</legend>
            {finishes.map(([n, bg], i) =>
              <button key={n} className="swatch" style={{ background: bg }} aria-label={n} aria-pressed={i === finish} onClick={() => setFinish(i)}>{i === finish ? '✓' : ''}</button>)}
          </fieldset>
          <Link className="btn" to="/contact">Get a quote for this sign</Link>
        </div>
      </div>
    </section>
  )
}

function Group({ title, list, value, set }) {
  return (
    <fieldset><legend>{title}</legend>
      {list.map((n, i) =>
        <button key={n} aria-pressed={i === value} onClick={() => set(i)}>{i === value && '✓ '}{n}</button>)}
    </fieldset>
  )
}