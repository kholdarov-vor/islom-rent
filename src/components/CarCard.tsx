import { ArrowRight, BriefcaseBusiness, Check, Fuel, Snowflake, Star, UsersRound } from 'lucide-react'
import type { Car } from '../data/carsData'

type Props = {
  car: Car
  onViewDeal: () => void
}

export default function CarCard({ car, onViewDeal }: Props) {
  return (
    <article className="car-card">
      <div className="car-image-wrap">
        <img className="car-image" src={car.image} alt={car.imageAlt} loading="lazy" />
        {car.badge && <span className={`car-badge badge-${car.badgeTone ?? 'blue'}`}>{car.badgeTone === 'green' && <span className="badge-leaf">✳</span>}{car.badge}</span>}
        <button className="save-car" aria-label={`Save ${car.name}`}><span>♡</span></button>
      </div>
      <div className="car-main">
        <div className="car-details">
          <div className="car-title-row">
            <div><h3>{car.name}</h3><span className="car-trim">{car.trim} <span>·</span> {car.type}</span></div>
            <div className="car-rating"><Star size={13} fill="currentColor" /><strong>{car.rating}</strong><span>Excellent</span></div>
          </div>
          <div className="car-specs">
            <span><UsersRound size={15} /> {car.seats} seats</span>
            <span><BriefcaseBusiness size={15} /> {car.bags} bags</span>
            <span><Snowflake size={15} /> A/C</span>
            <span><Fuel size={15} /> {car.transmission}</span>
          </div>
          <div className="car-benefits">
            <span><Check size={13} /> {car.unlimitedMileage ? 'Unlimited mileage' : '200 mi/day'}</span>
            {car.freeCancellation && <span><Check size={13} /> Free cancellation</span>}
          </div>
          <div className="supplier-rating">
            <span className={`supplier-logo supplier-${car.supplier.toLowerCase()}`}>{car.supplier}</span>
            <span className="supplier-separator" />
            <span>Pick-up at airport</span>
          </div>
        </div>
        <div className="car-price">
          <span className="price-label">TOTAL FOR 5 DAYS</span>
          <div className="total-price"><span>$</span>{car.pricePerDay * 5}</div>
          <div className="per-day">or <strong>${car.pricePerDay}</strong> / day</div>
          <div className="price-tax-note">Taxes & fees included</div>
          <button className="deal-button" onClick={onViewDeal}>View deal <ArrowRight size={15} /></button>
          <span className="total-comparison">{car.totalLabel} · pay at pickup</span>
        </div>
      </div>
    </article>
  )
}
