export type Partner = {
  id: string
  name: string
  logo: string
  website?: string
  /** Light/white logos need a dark tile on the white partners band */
  logoOnDark?: boolean
}

export const partners: Partner[] = [
  {
    id: '1',
    name: 'Rwanda Development Board',
    logo: 'https://rdb.rw/wp-content/uploads/2026/02/rdb-251X55.jpg',
    website: 'https://rdb.rw',
  },
  {
    id: '2',
    name: 'Rwanda Housing Authority',
    logo: 'https://www.jobinrwanda.com/sites/default/files/styles/medium/public/employer_logos/logo_880601353.jpg',
    website: 'https://www.rha.gov.rw',
  },
  {
    id: '3',
    name: 'Landmark Studio',
    logo: 'https://landmark.co.rw/logo.png',
    website: 'https://landmark.co.rw',
  },
  {
    id: '4',
    name: 'Genesis & Gilgal Construction',
    logo: 'https://genesisandgilgalconstruction.com/images/Group%203%20(1).png',
    website: 'https://genesisandgilgalconstruction.com',
  },
  {
    id: '5',
    name: 'WASAC Group',
    logo: 'https://www.wasac.rw/images/logo-white.png',
    website: 'https://www.wasac.rw',
    logoOnDark: true,
  },
  {
    id: '6',
    name: 'Cyusa Construction',
    logo: 'https://cyusaconstruction.com/assets/img/cyusalogo.png',
    website: 'https://cyusaconstruction.com',
  },
]
