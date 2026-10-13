import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Icon from './Icons.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/features/', label: 'Features' },
  { to: '/how-it-works/', label: 'How It Works' },
  { to: '/ai-trading/', label: 'AI Trading' },
  { to: '/faq/', label: 'FAQ' },
  { to: '/contact/', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={close} aria-label="Atlas Quantum home">
          <img
            className="brand-logo"
            src="/images/Atlas-Quantum-logo.webp"
            alt="Atlas Quantum"
            width="350"
            height="51"
          />
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {link.label.toUpperCase()}
            </NavLink>
          ))}
        </nav>

        <div className="nav-cta-wrap">
          <Link to="/register/" className="btn btn-primary nav-cta">
            SIGN UP
          </Link>
        </div>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
      </div>

      {open && (
        <nav className="mobile-menu open" aria-label="Mobile navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={close}
            >
              {link.label.toUpperCase()}
            </NavLink>
          ))}
          <Link to="/register/" className="btn btn-primary" onClick={close}>
            SIGN UP
          </Link>
        </nav>
      )}
    </header>
  )
}
