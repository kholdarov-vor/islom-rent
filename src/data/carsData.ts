export type CarType = 'Economy' | 'SUV' | 'Luxury' | 'Electric' | 'Van'

export type Car = {
  id: string
  name: string
  trim: string
  type: CarType
  image: string
  imageAlt: string
  transmission: 'Automatic' | 'Manual'
  seats: number
  bags: number
  supplier: string
  pricePerDay: number
  recommendedScore: number
  freeCancellation: boolean
  unlimitedMileage: boolean
  fuel: string
  locations: string[]
  badge?: string
  badgeTone?: 'amber' | 'green' | 'blue'
  rating: string
  totalLabel: string
}

const photo = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const carsData: Car[] = [
  {
    id: 'toyota-corolla', name: 'Toyota Corolla', trim: 'or similar', type: 'Economy',
    image: photo('photo-1621007947382-bb3c3994e3fb'), imageAlt: 'Silver compact sedan parked in the city',
    transmission: 'Automatic', seats: 5, bags: 2, supplier: 'Enterprise', pricePerDay: 38, recommendedScore: 97,
    freeCancellation: true, unlimitedMileage: true, fuel: 'Gas', locations: ['Los Angeles', 'San Diego', 'San Francisco'],
    badge: 'BEST VALUE', badgeTone: 'amber', rating: '9.2', totalLabel: '$228 total',
  },
  {
    id: 'honda-civic', name: 'Honda Civic', trim: 'or similar', type: 'Economy',
    image: photo('photo-1590362891991-f776e747a588'), imageAlt: 'Modern blue sedan on a scenic road',
    transmission: 'Automatic', seats: 5, bags: 2, supplier: 'Hertz', pricePerDay: 41, recommendedScore: 92,
    freeCancellation: true, unlimitedMileage: true, fuel: 'Gas', locations: ['Los Angeles', 'San Francisco', 'Phoenix'],
    rating: '9.0', totalLabel: '$246 total',
  },
  {
    id: 'toyota-camry', name: 'Toyota Camry', trim: 'or similar', type: 'Economy',
    image: photo('photo-1623869675781-80aa31012a5a'), imageAlt: 'Elegant dark sedan on an open road',
    transmission: 'Automatic', seats: 5, bags: 3, supplier: 'Avis', pricePerDay: 49, recommendedScore: 89,
    freeCancellation: true, unlimitedMileage: true, fuel: 'Hybrid', locations: ['Los Angeles', 'Las Vegas', 'San Diego'],
    badge: 'GREAT MILEAGE', badgeTone: 'green', rating: '9.4', totalLabel: '$294 total',
  },
  {
    id: 'jeep-compass', name: 'Jeep Compass', trim: 'or similar', type: 'SUV',
    image: photo('photo-1519641471654-76ce0107ad1b'), imageAlt: 'Dark SUV ready for a road trip',
    transmission: 'Automatic', seats: 5, bags: 3, supplier: 'Sixt', pricePerDay: 58, recommendedScore: 93,
    freeCancellation: true, unlimitedMileage: true, fuel: 'Gas', locations: ['Los Angeles', 'Denver', 'Phoenix'],
    badge: 'POPULAR PICK', badgeTone: 'blue', rating: '9.1', totalLabel: '$348 total',
  },
  {
    id: 'tesla-model-3', name: 'Tesla Model 3', trim: 'or similar', type: 'Electric',
    image: photo('photo-1560958089-b8a1929cea89'), imageAlt: 'White electric sedan with minimalist styling',
    transmission: 'Automatic', seats: 5, bags: 2, supplier: 'Hertz', pricePerDay: 72, recommendedScore: 96,
    freeCancellation: true, unlimitedMileage: true, fuel: 'Electric', locations: ['Los Angeles', 'San Francisco', 'Las Vegas'],
    badge: 'ELECTRIC', badgeTone: 'green', rating: '9.6', totalLabel: '$432 total',
  },
  {
    id: 'bmw-3-series', name: 'BMW 3 Series', trim: 'or similar', type: 'Luxury',
    image: photo('photo-1555215695-3004980ad54e'), imageAlt: 'Luxury black BMW sedan',
    transmission: 'Automatic', seats: 5, bags: 3, supplier: 'Sixt', pricePerDay: 98, recommendedScore: 90,
    freeCancellation: false, unlimitedMileage: true, fuel: 'Gas', locations: ['Los Angeles', 'San Diego', 'Miami'],
    badge: 'PREMIUM', badgeTone: 'blue', rating: '9.5', totalLabel: '$588 total',
  },
  {
    id: 'ford-mustang', name: 'Ford Mustang', trim: 'or similar', type: 'Luxury',
    image: photo('photo-1584345604476-8ec5e12e42dd'), imageAlt: 'Red sports car on a coastal highway',
    transmission: 'Automatic', seats: 4, bags: 2, supplier: 'Avis', pricePerDay: 89, recommendedScore: 87,
    freeCancellation: true, unlimitedMileage: false, fuel: 'Gas', locations: ['Los Angeles', 'Las Vegas', 'Miami'],
    rating: '9.1', totalLabel: '$534 total',
  },
  {
    id: 'kia-sportage', name: 'Kia Sportage', trim: 'or similar', type: 'SUV',
    image: photo('photo-1492144534655-ae79c964c9d7'), imageAlt: 'White SUV parked on a mountain road',
    transmission: 'Automatic', seats: 5, bags: 3, supplier: 'Enterprise', pricePerDay: 55, recommendedScore: 91,
    freeCancellation: true, unlimitedMileage: true, fuel: 'Gas', locations: ['Los Angeles', 'San Francisco', 'Denver'],
    rating: '9.3', totalLabel: '$330 total',
  },
  {
    id: 'chevrolet-tahoe', name: 'Chevrolet Tahoe', trim: 'or similar', type: 'SUV',
    image: photo('photo-1533473359331-0135ef1b58bf'), imageAlt: 'Spacious dark SUV on a forest road',
    transmission: 'Automatic', seats: 7, bags: 4, supplier: 'Hertz', pricePerDay: 112, recommendedScore: 85,
    freeCancellation: false, unlimitedMileage: true, fuel: 'Gas', locations: ['Los Angeles', 'Phoenix', 'Denver'],
    badge: 'ROOM FOR MORE', badgeTone: 'amber', rating: '9.0', totalLabel: '$672 total',
  },
  {
    id: 'polestar-2', name: 'Polestar 2', trim: 'or similar', type: 'Electric',
    image: photo('photo-1617788138017-80ad40651399'), imageAlt: 'Modern electric car in a city setting',
    transmission: 'Automatic', seats: 5, bags: 2, supplier: 'Sixt', pricePerDay: 84, recommendedScore: 88,
    freeCancellation: true, unlimitedMileage: true, fuel: 'Electric', locations: ['Los Angeles', 'San Francisco', 'Seattle'],
    badge: 'ELECTRIC', badgeTone: 'green', rating: '9.4', totalLabel: '$504 total',
  },
  {
    id: 'mazda-cx-5', name: 'Mazda CX-5', trim: 'or similar', type: 'SUV',
    image: photo('photo-1511895426328-dc8714191300'), imageAlt: 'Blue compact SUV on a scenic country road',
    transmission: 'Manual', seats: 5, bags: 3, supplier: 'Enterprise', pricePerDay: 52, recommendedScore: 83,
    freeCancellation: true, unlimitedMileage: true, fuel: 'Gas', locations: ['Los Angeles', 'San Diego', 'Seattle'],
    rating: '9.2', totalLabel: '$312 total',
  },
  {
    id: 'chrysler-pacifica', name: 'Chrysler Pacifica', trim: 'or similar', type: 'Van',
    image: photo('photo-1619767886558-efdc259cde1a'), imageAlt: 'Family minivan parked by a coastal overlook',
    transmission: 'Automatic', seats: 7, bags: 5, supplier: 'Avis', pricePerDay: 79, recommendedScore: 86,
    freeCancellation: true, unlimitedMileage: true, fuel: 'Hybrid', locations: ['Los Angeles', 'San Francisco', 'Orlando'],
    badge: 'FAMILY FAVORITE', badgeTone: 'blue', rating: '9.3', totalLabel: '$474 total',
  },
]
