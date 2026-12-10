import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownUp, ChevronDown, SlidersHorizontal, Sparkles } from 'lucide-react'
import { carsData, type Car, type CarType } from './data/carsData'
import Navbar from './components/Navbar'
import HeroSearch from './components/HeroSearch'
import FilterSidebar from './components/FilterSidebar'
import CarCard from './components/CarCard'
import BookingModal from './components/BookingModal'
import Footer from './components/Footer'
import './App.css'

export type Filters = {
  types: CarType[]
  transmission: string[]
  suppliers: string[]
  maxPrice: number
  freeCancellation: boolean
}

const initialFilters: Filters = {
  types: [],
  transmission: [],
  suppliers: [],
  maxPrice: 180,
  freeCancellation: false,
}

const airportAliases: Record<string, string> = {
  lax: 'los angeles',
  sfo: 'san francisco',
  san: 'san diego',
  las: 'las vegas',
  jfk: 'new york',
  sea: 'seattle',
}

function App() {
  const [location, setLocation] = useState('Los Angeles')
  const [filters, setFilters] = useState<Filters>(initialFilters)
  const [sort, setSort] = useState('recommended')
  const [selectedCar, setSelectedCar] = useState<Car | null>(null)
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false)

  const visibleCars = useMemo(() => {
    const rawQuery = location.trim().toLowerCase().split(/[,(]/)[0].trim()
    const query = airportAliases[rawQuery] ?? rawQuery
    const filtered = carsData.filter((car) => {
      const locationMatch =
        !query ||
        car.locations.some((city) => {
          const cityName = city.toLowerCase()
          return cityName.includes(query) || query.includes(cityName)
        })
      return (
        locationMatch &&
        (!filters.types.length || filters.types.includes(car.type)) &&
        (!filters.transmission.length || filters.transmission.includes(car.transmission)) &&
        (!filters.suppliers.length || filters.suppliers.includes(car.supplier)) &&
        car.pricePerDay <= filters.maxPrice &&
        (!filters.freeCancellation || car.freeCancellation)
      )
    })

    return filtered.sort((a, b) => {
      if (sort === 'price-low') return a.pricePerDay - b.pricePerDay
      if (sort === 'price-high') return b.pricePerDay - a.pricePerDay
      return b.recommendedScore - a.recommendedScore
    })
  }, [filters, location, sort])

  const updateFilters = (next: Filters) => setFilters(next)

  return (
    <div className="app-shell bg-canvas text-ink">
      <Navbar />
      <main>
        <HeroSearch location={location} onLocationChange={setLocation} />

        <section className="results-section" id="cars">
          <div className="results-topline">
            <div>
              <p className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT ADVENTURE STARTS HERE</p>
              <h2>Find your perfect ride</h2>
              <p className="results-subtitle">
                Great cars, clear prices, and a little more room to roam.
              </p>
            </div>
            <div className="results-controls">
              <button className="mobile-filter-button" onClick={() => setFilterDrawerOpen(true)}>
                <SlidersHorizontal size={16} /> Filters
              </button>
              <label className="sort-control">
                <ArrowDownUp size={15} />
                <span>Sort by</span>
                <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort cars">
                  <option value="recommended">Recommended</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                </select>
                <ChevronDown size={14} className="sort-chevron" />
              </label>
            </div>
          </div>

          <div className="listing-layout">
            <aside className="desktop-filter">
              <FilterSidebar filters={filters} onChange={updateFilters} />
            </aside>
            <div className="listing-content">
              <div className="listing-summary">
                <div>
                  <strong>{visibleCars.length} cars</strong>
                  <span> available for your trip</span>
                </div>
                <span className="listing-location"><span className="location-pip" /> {location || 'All locations'}</span>
              </div>

              {visibleCars.length > 0 ? (
                <div className="car-list">
                  <AnimatePresence mode="popLayout">
                    {visibleCars.map((car, index) => (
                      <motion.div
                        key={car.id}
                        layout
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, delay: Math.min(index * 0.025, 0.2) }}
                      >
                        <CarCard car={car} onViewDeal={() => setSelectedCar(car)} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon"><Sparkles size={22} /></div>
                  <h3>No cars match those filters</h3>
                  <p>Try a different city or loosen up your filters to see more rides.</p>
                  <button className="text-button" onClick={() => { setFilters(initialFilters); setLocation('') }}>
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="trust-section" aria-label="Why book with Roam">
          <div className="trust-heading">
            <p className="eyebrow">THE ROAM PROMISE</p>
            <h2>Good trips start with good details.</h2>
          </div>
          <div className="trust-grid">
            <article className="trust-item">
              <div className="trust-icon trust-icon-blue"><span>✓</span></div>
              <div><h3>No hidden fees</h3><p>The price you see is the price you pay. No surprises at the counter.</p></div>
            </article>
            <article className="trust-item">
              <div className="trust-icon trust-icon-peach"><span>24</span></div>
              <div><h3>Here when you need us</h3><p>Real humans, real help, any time of day or night.</p></div>
            </article>
            <article className="trust-item">
              <div className="trust-icon trust-icon-green"><span>↺</span></div>
              <div><h3>Plans can change</h3><p>Free cancellation up to 48 hours before pickup on select cars.</p></div>
            </article>
          </div>
          <div className="trust-footnote">We make the getting-there part feel like a good part.</div>
        </section>
      </main>

      <Footer />

      <AnimatePresence>
        {selectedCar && <BookingModal car={selectedCar} onClose={() => setSelectedCar(null)} />}
      </AnimatePresence>
      <AnimatePresence>
        {filterDrawerOpen && (
          <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setFilterDrawerOpen(false)}>
            <motion.div
              className="filter-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="drawer-heading"><h2>Filters</h2><button className="icon-button" onClick={() => setFilterDrawerOpen(false)} aria-label="Close filters">×</button></div>
              <FilterSidebar filters={filters} onChange={updateFilters} />
              <button className="button button-primary drawer-apply" onClick={() => setFilterDrawerOpen(false)}>Show {visibleCars.length} cars</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
