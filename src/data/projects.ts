export type ProjectListing = {
  id: string
  title: string
  image: string
  images: string[]
  alt: string
  price: number
  location: string
  sqft: number
  bedrooms: number
  bathrooms: number
  type: 'residential' | 'commercial' | 'renovation'
  status: 'for-sale' | 'service-package'
  description: string
  highlights: string[]
}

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
    location: 'Nyarutarama, Kigali',
    sqft: 3200,
    bedrooms: 4,
    bathrooms: 3,
    type: 'residential',
    status: 'for-sale',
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
    sqft: 5200,
    bedrooms: 5,
    bathrooms: 4,
    type: 'residential',
    status: 'for-sale',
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
    price: 2800000,
    location: 'CBD, Kigali',
    sqft: 12000,
    bedrooms: 0,
    bathrooms: 8,
    type: 'commercial',
    status: 'for-sale',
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
    sqft: 1100,
    bedrooms: 2,
    bathrooms: 1,
    type: 'renovation',
    status: 'service-package',
    description: 'Industrial loft conversion with exposed brick, mezzanine bedroom, and skylights.',
    highlights: ['Exposed brick', 'Mezzanine bedroom', 'Skylights', 'Custom steel staircase'],
  },
]

export function getProjectById(id: string): ProjectListing | undefined {
  return projectListings.find((p) => p.id === id)
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)
}
