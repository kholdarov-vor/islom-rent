import { useState, type FormEvent } from 'react'
import { ArrowRight, Camera, Mail, Network, ShieldCheck } from 'lucide-react'

const linkGroups = [
  { title: 'Explore', links: ['Find a car', 'Popular destinations', 'Weekend getaways', 'Road trip guide'] },
  { title: 'Your booking', links: ['Manage a booking', 'Rental requirements', 'Insurance & protection', 'Cancellation policy'] },
  { title: 'About Roam', links: ['Our story', 'How it works', 'Careers', 'Get in touch'] },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubscribed(true)
  }

  return (
    <footer className="site-footer" id="footer">
      <div className="newsletter-band">
        <div className="newsletter-inner page-container">
          <div className="newsletter-copy">
            <div className="newsletter-icon"><Mail size={18} /></div>
            <div><p className="eyebrow">A LITTLE INSPIRATION, DELIVERED</p><h2>Good trips start in your inbox.</h2><p>Get the occasional escape-worthy deal. No noise, just the good stuff.</p></div>
          </div>
          <form className="newsletter-form" onSubmit={subscribe}>
            {subscribed ? (
              <div className="newsletter-success"><span>✓</span> You're on the list. See you out there!</div>
            ) : (
              <>
                <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
                <input id="newsletter-email" type="email" required placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} />
                <button type="submit" aria-label="Sign up for the newsletter"><ArrowRight size={18} /></button>
              </>
            )}
          </form>
        </div>
      </div>
      <div className="footer-main page-container">
        <div className="footer-brand-column">
          <a className="brand footer-brand" href="#"><span className="brand-mark"><span /><span /></span><span>roam<span className="brand-period">.</span></span></a>
          <p>Go further. Find your way.<br />Make the most of the miles in between.</p>
          <div className="footer-socials"><a href="#footer" aria-label="Instagram"><Camera size={16} /></a><a href="#footer" aria-label="LinkedIn"><Network size={16} /></a></div>
        </div>
        {linkGroups.map((group) => (
          <div className="footer-link-group" key={group.title}>
            <h3>{group.title}</h3>
            {group.links.map((link) => <a href="#cars" key={link}>{link}</a>)}
          </div>
        ))}
        <div className="footer-apps">
          <h3>Take Roam with you</h3>
          <p>Your next great trip is one tap away.</p>
          <a className="app-store-badge" href="#footer"><span className="store-icon">◈</span><span><small>Download on the</small><strong>App Store</strong></span></a>
          <a className="app-store-badge" href="#footer"><span className="store-icon">▷</span><span><small>GET IT ON</small><strong>Google Play</strong></span></a>
        </div>
      </div>
      <div className="footer-bottom page-container">
        <span>© 2026 Roam Travel, Inc. All rights reserved.</span>
        <div className="legal-links"><a href="#footer">Privacy</a><a href="#footer">Terms</a><a href="#footer">Accessibility</a></div>
        <span className="footer-trust"><ShieldCheck size={14} /> Secure booking, always</span>
      </div>
    </footer>
  )
}
