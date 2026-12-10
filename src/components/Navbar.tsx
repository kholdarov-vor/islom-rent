import { useState } from 'react'
import { Menu, X, ChevronDown, Globe2, CircleHelp, UserRound } from 'lucide-react'

const links = [
  { label: 'Deals', href: '#cars' },
  { label: 'Locations', href: '#search' },
  { label: 'Manage booking', href: '#footer' },
  { label: 'Help', href: '#footer' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [localeOpen, setLocaleOpen] = useState(false)
  const [locale, setLocale] = useState('USD · EN')

  return (
    <header className="site-header">
      <nav className="navbar page-container" aria-label="Main navigation">
        <a className="brand" href="#" aria-label="Roam home">
          <span className="brand-mark"><span /><span /></span>
          <span>roam<span className="brand-period">.</span></span>
        </a>
        <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          {links.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
          ))}
          <div className="mobile-nav-locale">
            <button onClick={() => setLocaleOpen((open) => !open)}><Globe2 size={16} /> {locale}</button>
            {localeOpen && (
              <div className="locale-menu">
                {['USD · EN', 'EUR · EN', 'GBP · EN'].map((option) => (
                  <button key={option} onClick={() => { setLocale(option); setLocaleOpen(false) }}>{option}</button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="nav-actions">
          <div className="locale-wrap">
            <button className="locale-button" onClick={() => setLocaleOpen((open) => !open)} aria-expanded={localeOpen}>
              <Globe2 size={16} /> {locale} <ChevronDown size={13} />
            </button>
            {localeOpen && (
              <div className="locale-menu desktop-locale-menu">
                {['USD · EN', 'EUR · EN', 'GBP · EN'].map((option) => (
                  <button key={option} onClick={() => { setLocale(option); setLocaleOpen(false) }}>{option}</button>
                ))}
              </div>
            )}
          </div>
          <a className="help-link" href="#footer"><CircleHelp size={16} /> Help</a>
          <button className="sign-in-button"><UserRound size={15} /> Sign in</button>
        </div>
        <button className="mobile-menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
    </header>
  )
}
