export type Testimonial = {
  id: string
  name: string
  role: string
  quote: string
  avatar: string
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Jean-Pierre Nkurunziza',
    role: 'Homeowner, Kigali',
    quote:
      'better homes Rwanda transformed our family home beyond expectations. Professional team, transparent communication, and delivered on time.',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: '2',
    name: 'Aline Uwase',
    role: 'Property Developer',
    quote:
      'We have partnered on three commercial projects. Their attention to detail and quality craftsmanship sets them apart in Rwanda.',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: '3',
    name: 'Emmanuel Habimana',
    role: 'Business Owner, Musanze',
    quote:
      'From renovation to extension, every phase was handled with care. I would recommend better homes Rwanda without hesitation.',
    avatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
  },
]
