export type ServiceSubtype = {
  id: string
  label: string
}

export type Service = {
  id: string
  title: string
  subtitle: string
  description: string
  longDescription: string
  features: string[]
  image: string
  subtypes: ServiceSubtype[]
}

export const services: Service[] = [
  {
    id: 'construction',
    title: 'Construction',
    subtitle: 'Custom new homes built to last.',
    description:
      'From foundation to finishing touches, we deliver turnkey residential and commercial construction with premium materials and rigorous quality control.',
    longDescription:
      'Our construction team manages every phase of your build — site preparation, structural work, MEP installation, and interior finishing. We partner with licensed engineers and architects to ensure your project meets all local codes and exceeds your expectations.',
    features: [
      'New home builds',
      'Commercial structures',
      'Structural engineering support',
      'Permit & compliance handling',
    ],
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    subtypes: [
      { id: 'new-home', label: 'New Home Build' },
      { id: 'commercial', label: 'Commercial Structure' },
      { id: 'multi-unit', label: 'Multi-Unit Development' },
      { id: 'custom', label: 'Custom / Other' },
    ],
  },
  {
    id: 'renovation',
    title: 'Renovation',
    subtitle: 'Transform existing spaces with precision.',
    description:
      'Complete interior and exterior renovations that modernize your property while preserving its character and maximizing resale value.',
    longDescription:
      'Whether you need a single-room refresh or a full-property overhaul, our renovation specialists handle demolition, structural modifications, plumbing, electrical, and finishing work. We provide detailed scope documents and transparent timelines before any work begins.',
    features: [
      'Kitchen & bathroom remodels',
      'Interior redesign',
      'Facade restoration',
      'Energy-efficient upgrades',
    ],
    image:
      'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=80',
    subtypes: [
      { id: 'kitchen', label: 'Kitchen Remodel' },
      { id: 'bathroom', label: 'Bathroom Remodel' },
      { id: 'full-interior', label: 'Full Interior Renovation' },
      { id: 'exterior', label: 'Exterior / Facade' },
      { id: 'basement', label: 'Basement Finishing' },
      { id: 'custom', label: 'Custom / Other' },
    ],
  },
  {
    id: 'extension',
    title: 'Extension',
    subtitle: 'Expand your living space seamlessly.',
    description:
      'Architectural extensions that blend with your existing structure — extra rooms, floors, garages, and outdoor living areas.',
    longDescription:
      "Extensions require careful planning to match your home's existing architecture. We handle structural assessments, planning permissions, and construction so your new space feels like it was always part of the original design.",
    features: [
      'Room additions',
      'Second-story extensions',
      'Garage & annex builds',
      'Terrace & patio construction',
    ],
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    subtypes: [
      { id: 'single-room', label: 'Single Room Addition' },
      { id: 'second-story', label: 'Second Story Extension' },
      { id: 'garage', label: 'Garage / Annex' },
      { id: 'outdoor', label: 'Terrace / Patio' },
      { id: 'custom', label: 'Custom / Other' },
    ],
  },
  {
    id: 'consultation',
    title: 'Consultation',
    subtitle: 'Expert guidance before you build.',
    description:
      'Professional advice on feasibility, budgeting, timelines, and design options so you can plan your project with confidence.',
    longDescription:
      'Not sure where to start? Our consultants visit your site, assess structural conditions, review your goals, and deliver a clear roadmap with cost estimates and recommended next steps — before you commit to a full build.',
    features: [
      'Site assessments',
      'Budget planning',
      'Design recommendations',
      'Project roadmaps',
    ],
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    subtypes: [
      { id: 'site-assessment', label: 'Site Assessment' },
      { id: 'budget-planning', label: 'Budget Planning' },
      { id: 'design-review', label: 'Design Review' },
      { id: 'full-roadmap', label: 'Full Project Roadmap' },
    ],
  },
]

export function getServiceById(id: string): Service | undefined {
  return services.find((s) => s.id === id)
}
