import { SlidersHorizontal, X } from 'lucide-react'
import type { CarType } from '../data/carsData'
import type { Filters } from '../App'

type Props = {
  filters: Filters
  onChange: (filters: Filters) => void
}

const carTypes: { name: CarType; count: number }[] = [
  { name: 'Economy', count: 18 },
  { name: 'SUV', count: 24 },
  { name: 'Luxury', count: 12 },
  { name: 'Electric', count: 8 },
  { name: 'Van', count: 6 },
]
const suppliers = ['Enterprise', 'Hertz', 'Avis', 'Sixt']
const transmissions = ['Automatic', 'Manual']

export default function FilterSidebar({ filters, onChange }: Props) {
  const toggleArray = <T extends string>(list: T[], value: T): T[] =>
    list.includes(value) ? list.filter((item) => item !== value) : [...list, value]

  const activeCount = filters.types.length + filters.transmission.length + filters.suppliers.length + (filters.freeCancellation ? 1 : 0)
  const clearAll = () => onChange({ types: [], transmission: [], suppliers: [], maxPrice: 180, freeCancellation: false })

  return (
    <div className="filter-card">
      <div className="filter-heading">
        <div><SlidersHorizontal size={17} /><h3>Filters</h3>{activeCount > 0 && <span className="filter-count">{activeCount}</span>}</div>
        {activeCount > 0 && <button className="clear-filters" onClick={clearAll}>Clear all <X size={13} /></button>}
      </div>

      <section className="filter-group">
        <h4>Car type</h4>
        <div className="filter-options">
          {carTypes.map((option) => (
            <label className="filter-option" key={option.name}>
              <input type="checkbox" checked={filters.types.includes(option.name)} onChange={() => onChange({ ...filters, types: toggleArray(filters.types, option.name) })} />
              <span>{option.name}</span>
              <small>{option.count}</small>
            </label>
          ))}
        </div>
      </section>

      <section className="filter-group">
        <div className="filter-heading-inline"><h4>Price per day</h4><span className="price-readout">Up to <strong>${filters.maxPrice}</strong></span></div>
        <input className="price-range" type="range" min="30" max="180" step="5" value={filters.maxPrice} onChange={(event) => onChange({ ...filters, maxPrice: Number(event.target.value) })} aria-label="Maximum price per day" />
        <div className="range-labels"><span>$30</span><span>$180+</span></div>
      </section>

      <section className="filter-group">
        <h4>Transmission</h4>
        <div className="filter-options">
          {transmissions.map((item) => (
            <label className="filter-option" key={item}>
              <input type="checkbox" checked={filters.transmission.includes(item)} onChange={() => onChange({ ...filters, transmission: toggleArray(filters.transmission, item) })} />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="filter-group supplier-group">
        <h4>Supplier</h4>
        <div className="filter-options">
          {suppliers.map((supplier) => (
            <label className="filter-option" key={supplier}>
              <input type="checkbox" checked={filters.suppliers.includes(supplier)} onChange={() => onChange({ ...filters, suppliers: toggleArray(filters.suppliers, supplier) })} />
              <span className={`supplier-name supplier-${supplier.toLowerCase()}`}>{supplier}</span>
            </label>
          ))}
        </div>
      </section>

      <div className="cancellation-filter">
        <span className="cancellation-icon">↺</span>
        <span><strong>Free cancellation</strong><small>Filter flexible bookings</small></span>
        <label className="switch">
          <input type="checkbox" checked={filters.freeCancellation} onChange={(event) => onChange({ ...filters, freeCancellation: event.target.checked })} aria-label="Free cancellation" />
          <span className="switch-slider" />
        </label>
      </div>
      <div className="filter-footnote"><span>✓</span> Prices include taxes & fees</div>
    </div>
  )
}
