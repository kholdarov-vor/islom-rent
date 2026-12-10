import { useState, type FormEvent } from 'react'
import { ArrowRight, CalendarDays, Check, ChevronDown, Clock3, MapPin, Search } from 'lucide-react'

type Props = {
  location: string
  onLocationChange: (location: string) => void
}

const suggestions = [
  { name: 'Los Angeles', detail: 'California, United States', short: 'LAX' },
  { name: 'San Francisco', detail: 'California, United States', short: 'SFO' },
  { name: 'San Diego', detail: 'California, United States', short: 'SAN' },
  { name: 'Las Vegas', detail: 'Nevada, United States', short: 'LAS' },
  { name: 'New York', detail: 'New York, United States', short: 'JFK' },
  { name: 'Seattle', detail: 'Washington, United States', short: 'SEA' },
]

const asInputDate = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

export default function HeroSearch({ location, onLocationChange }: Props) {
  const [differentDropoff, setDifferentDropoff] = useState(false)
  const [dropoff, setDropoff] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState(location)
  const [driverUnder25, setDriverUnder25] = useState(false)

  const [defaultDates] = useState(() => {
    const pickup = new Date()
    pickup.setDate(pickup.getDate() + 8)
    const dropoff = new Date(pickup)
    dropoff.setDate(pickup.getDate() + 5)
    return { pickup: asInputDate(pickup), dropoff: asInputDate(dropoff) }
  })

  const submitSearch = (event: FormEvent) => {
    event.preventDefault()
    onLocationChange(selectedLocation || '')
    setShowSuggestions(false)
    document.getElementById('cars')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const matchingSuggestions = suggestions.filter((item) =>
    item.name.toLowerCase().includes(selectedLocation.toLowerCase()) ||
    item.short.toLowerCase().includes(selectedLocation.toLowerCase()),
  )

  return (
    <section className="hero" id="search">
      <div className="hero-background" />
      <div className="hero-content page-container">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="hero-kicker-star">✳</span> THE ROAD IS YOURS</div>
          <h1>Out there<br />is calling.</h1>
          <p>Find the right car for wherever the good stuff happens.</p>
        </div>
        <form className="search-panel" onSubmit={submitSearch}>
          <div className="search-panel-top">
            <div className="search-panel-title"><span className="search-title-icon"><Search size={16} /></span> Find your car</div>
            <div className="trip-toggle" role="group" aria-label="Drop-off location">
              <button type="button" className={!differentDropoff ? 'trip-toggle-active' : ''} onClick={() => setDifferentDropoff(false)}>Round trip</button>
              <button type="button" className={differentDropoff ? 'trip-toggle-active' : ''} onClick={() => setDifferentDropoff(true)}>Different drop-off</button>
            </div>
          </div>
          <div className={`search-fields ${differentDropoff ? 'search-fields-one-extra' : ''}`}>
            <div className="search-field location-field">
              <label htmlFor="pickup-location"><MapPin size={16} /> Pick-up location</label>
              <input
                id="pickup-location"
                value={selectedLocation}
                onChange={(event) => { setSelectedLocation(event.target.value); setShowSuggestions(true) }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => window.setTimeout(() => setShowSuggestions(false), 150)}
                placeholder="City, airport, or address"
                autoComplete="off"
              />
              {showSuggestions && matchingSuggestions.length > 0 && (
                <div className="location-suggestions">
                  {matchingSuggestions.slice(0, 5).map((item) => (
                    <button type="button" key={item.short} onMouseDown={(event) => event.preventDefault()} onClick={() => { setSelectedLocation(item.name); setShowSuggestions(false) }}>
                      <span className="suggestion-pin"><MapPin size={15} /></span>
                      <span><strong>{item.name}</strong><small>{item.detail}</small></span>
                      <span className="airport-code">{item.short}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            {differentDropoff && (
              <div className="search-field">
                <label htmlFor="dropoff-location"><MapPin size={16} /> Drop-off location</label>
                <input id="dropoff-location" value={dropoff} onChange={(event) => setDropoff(event.target.value)} placeholder="Where are you heading?" />
              </div>
            )}
            <div className="search-field date-field">
              <label htmlFor="pickup-date"><CalendarDays size={16} /> Pick-up</label>
              <div className="date-input-wrap">
                <input id="pickup-date" type="date" defaultValue={defaultDates.pickup} />
                <span className="date-time"><Clock3 size={13} /><select aria-label="Pick-up time" defaultValue="10:00"><option>10:00</option><option>08:00</option><option>12:00</option><option>14:00</option><option>16:00</option></select><ChevronDown size={12} /></span>
              </div>
            </div>
            <div className="search-field date-field">
              <label htmlFor="return-date"><CalendarDays size={16} /> Drop-off</label>
              <div className="date-input-wrap">
                <input id="return-date" type="date" defaultValue={defaultDates.dropoff} />
                <span className="date-time"><Clock3 size={13} /><select aria-label="Drop-off time" defaultValue="10:00"><option>10:00</option><option>08:00</option><option>12:00</option><option>14:00</option><option>16:00</option></select><ChevronDown size={12} /></span>
              </div>
            </div>
            <button className="search-submit" type="submit">Search cars <ArrowRight size={17} /></button>
          </div>
          <div className="search-panel-bottom">
            <label className="age-checkbox">
              <input type="checkbox" checked={driverUnder25} onChange={(event) => setDriverUnder25(event.target.checked)} />
              <span className="fake-checkbox">{driverUnder25 && <Check size={12} />}</span>
              Driver is under 25
            </label>
            <span className="search-assurance"><span className="assurance-check">✓</span> Free cancellation on select cars</span>
            <span className="search-secure">No hidden fees <span>·</span> Secure booking</span>
          </div>
        </form>
      </div>
      <div className="hero-caption"><span>Somewhere on the Pacific Coast Highway</span><span className="caption-line" /></div>
    </section>
  )
}
