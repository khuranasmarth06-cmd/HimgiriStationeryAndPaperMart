import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './Navbar.css'

const NAV = [
  ['/', 'Home'],
  ['/about', 'About Us'],
  ['/business', 'Our Business'],
  ['/values', 'Our Values'],
  ['/vision', 'Our Vision'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  return (
    <header>
      <Link to="/" className="brand-lockup" aria-label="Himgiri home">
        <img src="/img/logo.png" alt="Himgiri Stationery & Paper Mart" />
      </Link>
      <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
      <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        {NAV.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
      </nav>
    </header>
  )
}
