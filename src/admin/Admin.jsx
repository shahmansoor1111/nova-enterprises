import { useEffect, useState } from 'react'
import { services } from '../data/content'
import { supabase, ADMIN_EMAIL } from '../lib/supabase'
import { addImage, removeImage, getUploads, useUploads } from './store'
import './Admin.css'

export default function Admin() {
  const [allowed, setAllowed] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [show, setShow] = useState(false)

  useEffect(() => {
    supabase?.auth.getSession().then(({ data }) => setAllowed(Boolean(data.session)))
  }, [])

  const login = async e => {
    e.preventDefault()
    if (!supabase) return setError('Supabase settings are missing.')
    const { error } = await supabase.auth.signInWithPassword({ email: ADMIN_EMAIL, password })
    if (error) return setError('Wrong password. Please try again.')
    setError('')
    setAllowed(true)
  }

  const logout = async () => {
    await supabase.auth.signOut()
    setPassword('')
    setShow(false)
    setAllowed(false)
  }

  if (!allowed) return (
    <div className="adm adm-login">
      <form className="adm-card" onSubmit={login}>
        <h2>Admin login</h2>
        <label>Password
          <span className="adm-pass">
            <input type={show ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} autoFocus />
            <button type="button" className="adm-eye" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
                {show && <path d="M3 3l18 18" />}
              </svg>
            </button>
          </span>
        </label>
        {error && <p className="adm-error" role="alert">{error}</p>}
        <button className="adm-btn">Open dashboard</button>
      </form>
    </div>
  )

  return <Dashboard onLogout={logout} />
}

function Dashboard({ onLogout }) {
  useUploads()
  const [slug, setSlug] = useState(null)
  const [files, setFiles] = useState([])
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [home, setHome] = useState(true)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [inputKey, setInputKey] = useState(0)
  const service = services.find(s => s.slug === slug)

  const choose = next => { setSlug(next); setFiles([]); setInputKey(k => k + 1); setMessage('') }

  const upload = async e => {
    e.preventDefault()
    setBusy(true)
    setMessage('')
    let done = 0
    const failed = []
    for (const file of files) {
      try {
        await addImage({ slug, file, home, details: details.trim(), title: title.trim() || service.title })
        done += 1
      } catch {
        failed.push(file.name)
      }
    }
    setBusy(false)
    setFiles([])
    setTitle('')
    setDetails('')
    setInputKey(k => k + 1)
    setMessage(`${done} image(s) added to ${service.title}.` + (failed.length ? ` Could not add: ${failed.join(', ')} (use JPG or PNG).` : ''))
  }

  const remove = async image => {
    if (!window.confirm(`Delete "${image.title}"?`)) return
    try { await removeImage(image.id) } catch { setMessage('Could not delete that image.') }
  }

  return (
    <div className="adm">
      <div className="adm-top">
        <h2>Admin dashboard</h2>
        <button className="adm-ghost" onClick={onLogout}>Log out</button>
      </div>
      <p className="adm-note">Uploaded images are saved online and visible to all visitors.</p>

      <h3>1. Choose a section</h3>
      <div className="adm-cats">
        {services.map(s => (
          <button key={s.slug} className={s.slug === slug ? 'on' : ''} onClick={() => choose(s.slug)} disabled={busy}>
            <b>{s.title}</b><small>{s.gallery.length} images</small>
          </button>
        ))}
      </div>

      {service && <>
        <h3>2. Upload to {service.title}</h3>
        <form className="adm-card" onSubmit={upload}>
          <label className="adm-drop">
            {files.length ? `${files.length} image(s) selected` : 'Tap to choose images (JPG or PNG)'}
            <input key={inputKey} type="file" accept="image/jpeg,image/png,image/webp" multiple
              onChange={e => setFiles([...e.target.files])} />
          </label>
          <label>Title (optional)<input value={title} onChange={e => setTitle(e.target.value)} maxLength={80} /></label>
          <label>Details (optional)<textarea value={details} onChange={e => setDetails(e.target.value)} maxLength={300} rows={3} /></label>
          <label className="adm-check">
            <input type="checkbox" checked={home} onChange={e => setHome(e.target.checked)} /> Show on homepage (newest 3 appear there)
          </label>
          <button className="adm-btn" disabled={!files.length || busy}>{busy ? 'Uploading…' : 'Upload'}</button>
        </form>
        {message && <p className="adm-msg" role="status">{message}</p>}

        <h3>Your uploads</h3>
        {getUploads(slug).length === 0 && <p>No uploads in this section yet.</p>}
        <div className="adm-grid">
          {getUploads(slug).map(image => (
            <figure key={image.id}>
              <img src={image.src} alt={image.title} />
              <figcaption>{image.title}</figcaption>
              <button onClick={() => remove(image)}>Delete</button>
            </figure>
          ))}
        </div>
      </>}
    </div>
  )
}