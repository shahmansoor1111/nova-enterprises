import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { PAGES, SITE_URL } from '../data/seo'

const set = (selector, tag, attrs) => {
  let el = document.head.querySelector(selector)
  if (!el) el = document.head.appendChild(document.createElement(tag))
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v))
}

export default function useSeo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const page = PAGES[path]
    const [title, description, keywords] = page || ['Nova Enterprises', '', '']
    document.title = title
    set('meta[name="description"]', 'meta', { name: 'description', content: description })
    set('meta[name="keywords"]', 'meta', { name: 'keywords', content: keywords })
    set('meta[name="robots"]', 'meta', { name: 'robots', content: page ? 'index,follow' : 'noindex' })
    set('link[rel="canonical"]', 'link', { rel: 'canonical', href: SITE_URL + path })
  }, [pathname])
}