import { useCallback, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { company } from '../data/content'
import { brandImages } from '../assets/images'
import Footer from './Footer'
import ThemeToggle from './ThemeToggle'
import ServicesMenu from './ServicesMenu'
import { useUploads } from '../admin/store'
import useScrollReveal from './useScrollReveal'
import useSeo from './useSeo'

const links = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/blogs', 'Blogs'], ['/contact', 'Contact us']]

export default function Layout() {
  const { pathname } = useLocation()
    const uploads = useUploads()
  const [open, setOpen] = useState(false)
const [services, setServices] = useState(false)
const closeServices = useCallback(() => setServices(false), [])
useScrollReveal()
useSeo()

  useEffect(() => {
    setOpen(false)
    setServices(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  const toggleMenu = () => { setOpen(!open); setServices(false) }

  const onNavClick = (e, to) => {
    setOpen(false)
    if (to === '/services') {
      e.preventDefault()          // open the dropdown instead of changing page
      setServices(v => !v)
    } else {
      setServices(false)
    }
  }

  return (<>
    <header>
      <Link to="/"><img src={brandImages.logo} alt={company.name} /></Link>
      <ThemeToggle />
            <Link className="adm-link" to="/admin" aria-label="Admin" title="Admin">
        <svg viewBox="0 0 24 24"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-5 0-9 2.5-9 6v2h18v-2c0-3.5-4-6-9-6z" /></svg>
      </Link>
      <button className="menu" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={toggleMenu}>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
    <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
  </svg>
</button>
      <nav className={open ? 'open' : ''}>
        {links.map(([to, label]) => {
          const isServices = to === '/services'
          return (
            <NavLink key={to} to={to} end={to === '/'} onClick={e => onNavClick(e, to)}
              {...(isServices && {
                className: ({ isActive }) => `svc-trigger${isActive ? ' active' : ''}`,
                'aria-expanded': services,
                'aria-controls': 'services-menu',
              })}>
              {label}{isServices && <span className="chev" aria-hidden="true" />}
            </NavLink>
          )
        })}
      </nav>
    </header>
    <ServicesMenu open={services} onClose={closeServices} />
    <main key={pathname} className="page">
  <div key={pathname === '/admin' ? 'admin' : uploads}><Outlet /></div>
</main>
    <Footer />
  </>)
}
