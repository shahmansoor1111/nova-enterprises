import { useCallback, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { company } from '../data/content'
import { brandImages } from '../assets/images'
import Footer from './Footer'
import ThemeToggle from './ThemeToggle'
import ServicesMenu from './ServicesMenu'

const links = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/blogs', 'Blogs'], ['/contact', 'Contact us']]

export default function Layout() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [services, setServices] = useState(false)
  const closeServices = useCallback(() => setServices(false), [])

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
      <button className="menu" aria-expanded={open} onClick={toggleMenu}>{open ? 'Close' : 'Menu'}</button>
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
    <main key={pathname} className="page"><Outlet /></main>
    <Footer />
  </>)
}
