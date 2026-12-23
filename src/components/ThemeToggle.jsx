import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [mode, setMode] = useState(() => {
    try { return localStorage.getItem('mode') || 'dark' } catch { return 'dark' }
  })

  useEffect(() => {
    document.documentElement.dataset.mode = mode
    try { localStorage.setItem('mode', mode) } catch {}
  }, [mode])

  const next = mode === 'dark' ? 'light' : 'dark'
  return (
    <button className="mode" onClick={() => setMode(next)} aria-label={`Switch to ${next} mode`}>
      {mode === 'dark' ? '☀ Light' : '☾ Dark'}
    </button>
  )
}