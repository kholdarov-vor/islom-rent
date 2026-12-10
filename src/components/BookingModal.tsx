import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronDown, CircleHelp, ShieldCheck, X } from 'lucide-react'
import type { Car } from '../data/carsData'

type Props = {
  car: Car
  onClose: () => void
}

type Cover = 'basic' | 'plus'

export default function BookingModal({ car, onClose }: Props) {
  const [cover, setCover] = useState<Cover>('basic')
  const [confirmed, setConfirmed] = useState(false)
  const [email, setEmail] = useState('')
  const [fullName, setFullName] = useState('')
  const basePrice = car.pricePerDay * 5
  const coverPrice = cover === 'plus' ? 65 : 0
  const total = basePrice + coverPrice

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const submitBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setConfirmed(true)
  }

  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <motion.section
        className="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        initial={{ opacity: 0, y: 22, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
      >
        <div className="modal-topbar">
          <div className="modal-brand"><span className="brand-mark"><span /><span /></span> roam</div>
          <div className="secure-label"><ShieldCheck size={15} /> Secure booking</div>
          <button className="icon-button modal-close" onClick={onClose} aria-label="Close booking details"><X size={20} /></button>
        </div>

        <AnimatePresence mode="wait">
          {confirmed ? (
            <motion.div key="confirmation" className="booking-confirmation" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <span className="confirmation-icon"><CheckCircle2 size={32} /></span>
              <p className="eyebrow">YOU'RE ONE STEP CLOSER</p>
              <h2>Nice choice, {fullName.split(' ')[0]}.</h2>
              <p>Your trip details are ready. We sent a confirmation preview to <strong>{email}</strong>.</p>
              <div className="confirmation-summary"><span>{car.name} · 5 days</span><strong>${total}</strong></div>
              <button className="button button-primary" onClick={onClose}>Back to cars</button>
              <small>This is a demo booking. No payment has been taken.</small>
            </motion.div>
          ) : (
            <motion.div key="form" className="modal-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="modal-heading">
                <button className="modal-back-link" onClick={onClose}><ArrowLeft size={15} /> Back to cars</button>
                <p className="eyebrow">YOUR ROAD TRIP, SORTED</p>
                <h2 id="booking-title">Almost on your way.</h2>
                <p>Review your ride and add a little extra peace of mind.</p>
              </div>

              <div className="booking-layout">
                <div className="booking-options">
                  <article className="modal-car-summary">
                    <img src={car.image} alt={car.imageAlt} />
                    <div><span className="summary-type">{car.type} · {car.transmission}</span><h3>{car.name}</h3><span>{car.seats} seats · {car.bags} bags · A/C</span></div>
                    <span className="modal-supplier">{car.supplier}</span>
                  </article>

                  <section className="modal-section">
                    <div className="section-title-row"><div><span className="section-step">01</span><div><h3>Choose your protection</h3><p>Pick the cover that feels right for you.</p></div></div><button className="help-tip" aria-label="About protection"><CircleHelp size={15} /></button></div>
                    <label className={`cover-option ${cover === 'basic' ? 'cover-selected' : ''}`}>
                      <input type="radio" name="cover" value="basic" checked={cover === 'basic'} onChange={() => setCover('basic')} />
                      <span className="cover-radio" />
                      <span className="cover-copy"><strong>Standard cover</strong><small>Collision damage waiver · Theft protection</small><span className="cover-includes">✓ Included in your price</span></span>
                      <strong className="cover-price">Included</strong>
                    </label>
                    <label className={`cover-option ${cover === 'plus' ? 'cover-selected' : ''}`}>
                      <input type="radio" name="cover" value="plus" checked={cover === 'plus'} onChange={() => setCover('plus')} />
                      <span className="cover-radio" />
                      <span className="cover-copy"><strong>Roam Plus <span className="recommended-pill">RECOMMENDED</span></strong><small>Zero excess · Roadside assistance · Glass & tyre cover</small><span className="cover-includes">✓ Added peace of mind for your trip</span></span>
                      <strong className="cover-price">+$65</strong>
                    </label>
                  </section>

                  <section className="modal-section pickup-info">
                    <div className="section-title-row"><div><span className="section-step">02</span><div><h3>Pick-up details</h3><p>Los Angeles International Airport <span>·</span> Terminal shuttle</p></div></div><ChevronDown size={16} /></div>
                    <div className="pickup-timeline"><span className="timeline-dot" /><span>Follow signs to Rental Car Shuttles</span><span className="timeline-line" /><span className="timeline-dot timeline-dot-last" /><span>{car.supplier} counter · open 24 hours</span></div>
                  </section>

                  <section className="modal-section checkout-section">
                    <div className="section-title-row"><div><span className="section-step">03</span><div><h3>Who's driving?</h3><p>We'll send the details straight to your inbox.</p></div></div></div>
                    <form id="checkout-form" className="checkout-form" onSubmit={submitBooking}>
                      <label>Full name<input required autoComplete="name" value={fullName} onChange={(event) => setFullName(event.target.value)} placeholder="As it appears on your licence" /></label>
                      <label>Email address<input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></label>
                      <p className="checkout-fine-print"><ShieldCheck size={13} /> No charge today. Pay the supplier when you pick up your car.</p>
                    </form>
                  </section>
                </div>

                <aside className="price-summary">
                  <h3>Your trip</h3>
                  <div className="trip-dates"><span>DEC 18 <small>10:00 AM</small></span><span className="trip-arrow">→</span><span>DEC 23 <small>10:00 AM</small></span></div>
                  <div className="summary-location"><span>Pick-up & drop-off</span><strong>Los Angeles Intl. Airport <small>(LAX)</small></strong></div>
                  <div className="summary-divider" />
                  <div className="summary-line"><span>Car rental · 5 days</span><strong>${basePrice}</strong></div>
                  <div className="summary-line"><span>Taxes & fees</span><strong>Included</strong></div>
                  <div className="summary-line"><span>{cover === 'plus' ? 'Roam Plus protection' : 'Standard cover'}</span><strong>{cover === 'plus' ? '$65' : 'Included'}</strong></div>
                  <div className="summary-divider" />
                  <div className="summary-total"><span>Total price</span><strong>${total}<small> USD</small></strong></div>
                  <p className="summary-payment">You won't be charged until pick-up</p>
                  <button type="submit" form="checkout-form" className="button button-primary book-button">Continue to book <ArrowRight size={16} /></button>
                  <div className="cancellation-note"><Check size={14} /> {car.freeCancellation ? 'Free cancellation up to 48 hours before pick-up' : 'Cancellation terms apply — see supplier policy'}</div>
                  <div className="trustpilot-note"><span>★★★★★</span> <strong>4.8/5</strong> from 12,000+ happy travellers</div>
                </aside>
              </div>
              <div className="modal-bottom-note"><ShieldCheck size={14} /> Your information is encrypted and secure</div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>
    </motion.div>
  )
}
