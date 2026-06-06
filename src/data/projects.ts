export type PropertyAvailability = 'sale' | 'rent' | 'both'

export type MarketStatus = 'available' | 'sold' | 'rented'

export type ListingType = 'residential' | 'commercial' | 'renovation' | 'plot'

export type ListingRegion = 'kigali' | 'northern' | 'western' | 'southern' | 'eastern'

export type ProjectListing = {
  id: string
  title: string
  image: string
  images: string[]
  alt: string
  price: number
  rentPrice?: number
  location: string
  region: ListingRegion
  sqft: number
  bedrooms: number
  bathrooms: number
  type: ListingType
  status: 'property' | 'service-package'
  availability?: PropertyAvailability
  saleStatus?: MarketStatus
  rentStatus?: MarketStatus
  description: string
  highlights: string[]
}

export const locationRegions: { value: ListingRegion | 'all'; label: string }[] = [
  { value: 'all', label: 'All Locations' },
  { value: 'kigali', label: 'Kigali' },
  { value: 'northern', label: 'Northern Province' },
  { value: 'western', label: 'Western Province' },
  { value: 'southern', label: 'Southern Province' },
  { value: 'eastern', label: 'Eastern Province' },
]

export const priceRanges = [
  { value: 'all', label: 'Any Budget', min: 0, max: Infinity },
  { value: 'under-100k', label: 'Under $100k', min: 0, max: 100_000 },
  { value: '100k-500k', label: '$100k – $500k', min: 100_000, max: 500_000 },
  { value: '500k-1m', label: '$500k – $1M', min: 500_000, max: 1_000_000 },
  { value: 'over-1m', label: 'Over $1M', min: 1_000_000, max: Infinity },
] as const

export const rentPriceRanges = [
  { value: 'all', label: 'Any Budget', min: 0, max: Infinity },
  { value: 'under-2k', label: 'Under $2k/mo', min: 0, max: 2_000 },
  { value: '2k-5k', label: '$2k – $5k/mo', min: 2_000, max: 5_000 },
  { value: '5k-10k', label: '$5k – $10k/mo', min: 5_000, max: 10_000 },
  { value: 'over-10k', label: 'Over $10k/mo', min: 10_000, max: Infinity },
] as const

export const projectListings: ProjectListing[] = [
  {
    id: 'modern-home',
    title: 'Modern Home',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    ],
    alt: 'Modern home with swimming pool at dusk',
    price: 485000,
    rentPrice: 2200,
    location: 'Nyarutarama, Kigali',
    region: 'kigali',
    sqft: 3200,
    bedrooms: 4,
    bathrooms: 3,
    type: 'residential',
    status: 'property',
    availability: 'both',
    saleStatus: 'sold',
    description: 'Contemporary 4-bedroom home with open-plan living, pool, and smart-home integration.',
    highlights: ['Infinity pool', 'Smart-home ready', 'Open-plan kitchen', 'Landscaped garden'],
  },
  {
    id: 'complete-renovation',
    title: 'Complete Renovation',
    image:
      'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1620626011761-996a0ac00440?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    ],
    alt: 'Bright modern renovated kitchen',
    price: 89000,
    location: 'Remera, Kigali',
    region: 'kigali',
    sqft: 1800,
    bedrooms: 3,
    bathrooms: 2,
    type: 'renovation',
    status: 'service-package',
    description: 'Full interior renovation package including kitchen, bathrooms, and flooring.',
    highlights: ['Kitchen remodel', 'Bathroom upgrade', 'Hardwood flooring', 'LED lighting throughout'],
  },
  {
    id: 'home-extension',
    title: 'Home Extension',
    image:
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f86d756ca?auto=format&fit=crop&w=1200&q=80',
    ],
    alt: 'Residential home with extension',
    price: 125000,
    location: 'Kacyiru, Kigali',
    region: 'kigali',
    sqft: 900,
    bedrooms: 2,
    bathrooms: 1,
    type: 'residential',
    status: 'service-package',
    description: 'Two-room rear extension with bi-fold doors and integrated utility space.',
    highlights: ['Bi-fold doors', 'Utility room', 'Structural engineering included', 'Permit handling'],
  },
  {
    id: 'luxury-villa',
    title: 'Luxury Villa',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
    ],
    alt: 'Luxury villa with panoramic views',
    price: 1250000,
    location: 'Musanze, Northern Province',
    region: 'northern',
    sqft: 5200,
    bedrooms: 5,
    bathrooms: 4,
    type: 'residential',
    status: 'property',
    availability: 'sale',
    saleStatus: 'sold',
    description: 'Stunning waterfront villa with infinity pool, home cinema, and landscaped gardens.',
    highlights: ['Waterfront views', 'Home cinema', 'Wine cellar', 'Heated infinity pool'],
  },
  {
    id: 'office-complex',
    title: 'Office Complex',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
    ],
    alt: 'Modern glass office building',
    price: 0,
    rentPrice: 12000,
    location: 'CBD, Kigali',
    region: 'kigali',
    sqft: 12000,
    bedrooms: 0,
    bathrooms: 8,
    type: 'commercial',
    status: 'property',
    availability: 'rent',
    rentStatus: 'rented',
    description: 'Grade-A commercial space with LEED certification and flexible floor plates.',
    highlights: ['LEED certified', 'Flexible floor plates', '24/7 security', 'Underground parking'],
  },
  {
    id: 'loft-conversion',
    title: 'Loft Conversion',
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
    ],
    alt: 'Converted industrial loft apartment',
    price: 65000,
    location: 'Rubavu, Western Province',
    region: 'western',
    sqft: 1100,
    bedrooms: 2,
    bathrooms: 1,
    type: 'renovation',
    status: 'service-package',
    description: 'Industrial loft conversion with exposed brick, mezzanine bedroom, and skylights.',
    highlights: ['Exposed brick', 'Mezzanine bedroom', 'Skylights', 'Custom steel staircase'],
  },
  {
    id: 'kacyiru-plot',
    title: 'Kacyiru Residential Plot',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80',
    ],
    alt: 'Green residential plot with mountain views',
    price: 175000,
    location: 'Kacyiru, Kigali',
    region: 'kigali',
    sqft: 6500,
    bedrooms: 0,
    bathrooms: 0,
    type: 'plot',
    status: 'property',
    availability: 'sale',
    description: 'Prime residential plot with road access, water connection, and approved building plans.',
    highlights: ['Road access', 'Water & electricity nearby', 'Approved building plans', 'Gated community'],
  },
  {
    id: 'remera-plot',
    title: 'Remera Commercial Plot',
    image:
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    ],
    alt: 'Flat commercial plot along main road',
    price: 0,
    rentPrice: 3500,
    location: 'Remera, Kigali',
    region: 'kigali',
    sqft: 4200,
    bedrooms: 0,
    bathrooms: 0,
    type: 'plot',
    status: 'property',
    availability: 'rent',
    rentStatus: 'rented',
    description: 'Corner plot on a busy commercial corridor — ideal for retail, showroom, or mixed use.',
    highlights: ['Main road frontage', 'High visibility', 'Flexible lease terms', 'Parking space'],
  },
  {
    id: 'nyarutarama-plot',
    title: 'Nyarutarama Lake Plot',
    image:
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80',
    ],
    alt: 'Scenic plot overlooking a lake',
    price: 320000,
    rentPrice: 1800,
    location: 'Nyarutarama, Kigali',
    region: 'kigali',
    sqft: 8800,
    bedrooms: 0,
    bathrooms: 0,
    type: 'plot',
    status: 'property',
    availability: 'both',
    description: 'Premium lakeside plot with panoramic views — build your dream home or lease for events.',
    highlights: ['Lake views', 'Quiet neighborhood', 'Security perimeter', 'Landscaping allowance'],
  },
  {
    id: 'musanze-plot',
    title: 'Musanze Development Plot',
    image:
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    ],
    alt: 'Large rural plot with volcanic mountain backdrop',
    price: 95000,
    location: 'Musanze, Northern Province',
    region: 'northern',
    sqft: 15000,
    bedrooms: 0,
    bathrooms: 0,
    type: 'plot',
    status: 'property',
    availability: 'sale',
    description: 'Expansive plot near Musanze town — suited for hospitality, farming, or residential development.',
    highlights: ['Mountain views', 'Agricultural potential', 'Town proximity', 'Clear title deed'],
  },
]

export type ListingCategoryFilter =
  | 'all'
  | 'for-sale'
  | 'for-rent'
  | 'plots'
  | 'service-package'
  | 'residential'
  | 'commercial'

export type PriceFilterMode = 'sale' | 'rent'

export type ProjectFilterState = {
  category: ListingCategoryFilter
  region: ListingRegion | 'all'
  priceRange: string
  priceMode: PriceFilterMode
}

export function getProjectById(id: string): ProjectListing | undefined {
  return projectListings.find((p) => p.id === id)
}

export function getRealEstateListings(): ProjectListing[] {
  return projectListings.filter(isProperty)
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)
}

export function formatRentPrice(price: number): string {
  return `${formatPrice(price)}/mo`
}

export function isProperty(listing: ProjectListing): boolean {
  return listing.status === 'property'
}

export function isPlot(listing: ProjectListing): boolean {
  return listing.type === 'plot'
}

export function canBuy(listing: ProjectListing): boolean {
  return listing.status === 'property' && (listing.availability === 'sale' || listing.availability === 'both')
}

export function canRent(listing: ProjectListing): boolean {
  return listing.status === 'property' && (listing.availability === 'rent' || listing.availability === 'both')
}

export function isSold(listing: ProjectListing): boolean {
  return listing.saleStatus === 'sold'
}

export function isRented(listing: ProjectListing): boolean {
  return listing.rentStatus === 'rented'
}

export function isBuyable(listing: ProjectListing): boolean {
  return canBuy(listing) && !isSold(listing)
}

export function isRentable(listing: ProjectListing): boolean {
  return canRent(listing) && !isRented(listing)
}

export function isUnavailable(listing: ProjectListing): boolean {
  if (!isProperty(listing)) return false
  const buyable = canBuy(listing)
  const rentable = canRent(listing)
  if (buyable && rentable) return isSold(listing) && isRented(listing)
  if (buyable) return isSold(listing)
  if (rentable) return isRented(listing)
  return false
}

export function getAvailabilityLabel(availability: PropertyAvailability): string {
  switch (availability) {
    case 'sale':
      return 'For Sale'
    case 'rent':
      return 'For Rent'
    case 'both':
      return 'Sale & Rent'
  }
}

export function getTypeLabel(type: ListingType): string {
  switch (type) {
    case 'plot':
      return 'Plot'
    case 'residential':
      return 'Home'
    case 'commercial':
      return 'Commercial'
    case 'renovation':
      return 'Renovation'
  }
}

export function getListingPrice(
  listing: ProjectListing,
  inquiryType: 'buy' | 'rent' = 'buy',
): number {
  if (listing.status === 'service-package') return listing.price
  if (inquiryType === 'rent' && listing.rentPrice) return listing.rentPrice
  return listing.price
}

export function getFilterPrice(listing: ProjectListing, priceMode: PriceFilterMode): number | null {
  if (listing.status === 'service-package') {
    return priceMode === 'sale' ? listing.price : null
  }
  if (priceMode === 'rent') {
    return canRent(listing) && listing.rentPrice ? listing.rentPrice : null
  }
  return canBuy(listing) && listing.price > 0 ? listing.price : null
}

export function matchesCategory(listing: ProjectListing, category: ListingCategoryFilter): boolean {
  if (category === 'all') return true
  if (category === 'for-sale') return canBuy(listing)
  if (category === 'for-rent') return canRent(listing)
  if (category === 'plots') return listing.type === 'plot'
  if (category === 'service-package') return listing.status === 'service-package'
  return listing.type === category
}

export function matchesRegion(listing: ProjectListing, region: ListingRegion | 'all'): boolean {
  if (region === 'all') return true
  return listing.region === region
}

export function matchesPriceRange(
  listing: ProjectListing,
  priceRangeKey: string,
  priceMode: PriceFilterMode,
): boolean {
  if (priceRangeKey === 'all') return true

  const ranges = priceMode === 'rent' ? rentPriceRanges : priceRanges
  const range = ranges.find((r) => r.value === priceRangeKey)
  if (!range) return true

  const price = getFilterPrice(listing, priceMode)
  if (price === null) return false

  return price >= range.min && price < range.max
}

export function filterProjectListings(
  listings: ProjectListing[],
  filters: ProjectFilterState,
): ProjectListing[] {
  return listings.filter(
    (listing) =>
      matchesCategory(listing, filters.category) &&
      matchesRegion(listing, filters.region) &&
      matchesPriceRange(listing, filters.priceRange, filters.priceMode),
  )
}

export function getRealEstateSummary() {
  const listings = getRealEstateListings()
  const homes = listings.filter((l) => l.type !== 'plot')
  const plots = listings.filter((l) => l.type === 'plot')

  return {
    total: listings.length,
    homesForSale: homes.filter(canBuy).length,
    homesForRent: homes.filter(canRent).length,
    plotsForSale: plots.filter(canBuy).length,
    plotsForRent: plots.filter(canRent).length,
    plotsTotal: plots.length,
  }
}

export function getCardPrice(listing: ProjectListing): string {
  if (listing.status === 'service-package') return formatPrice(listing.price)
  if (listing.availability === 'sale') return formatPrice(listing.price)
  if (listing.availability === 'rent' && listing.rentPrice) return formatRentPrice(listing.rentPrice)
  if (listing.availability === 'both' && listing.rentPrice) {
    return `${formatPrice(listing.price)} · ${formatRentPrice(listing.rentPrice)}`
  }
  return formatPrice(listing.price)
}

export function resolveInquiryType(
  listing: ProjectListing,
  inquiryType: 'buy' | 'rent',
): 'buy' | 'rent' {
  if (listing.status === 'service-package') return 'buy'
  if (inquiryType === 'buy' && isBuyable(listing)) return 'buy'
  if (inquiryType === 'rent' && isRentable(listing)) return 'rent'
  if (isBuyable(listing)) return 'buy'
  if (isRentable(listing)) return 'rent'
  return 'buy'
}
