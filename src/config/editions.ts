// Editions Configuration
export interface EditionStats {
  participants: number
  projects: number
  hours: number
  mentors: number
}

export interface Edition {
  year: string
  title: string
  subtitle: string
  date: string
  status: 'upcoming' | 'ongoing' | 'completed'
  stats: EditionStats
  flickrAlbumId: string
  coverImage: string
}

export const editions: Record<string, Edition> = {
  '2025': {
    year: '2025',
    title: 'UAB THE HACK! 2025',
    subtitle: 'Quarta Edicio: Pirates!',
    date: '8-9 Novembre 2025',
    status: 'completed',
    stats: {
      participants: 250,
      projects: 50,
      hours: 32,
      mentors: 20
    },
    flickrAlbumId: '72177720330234915',
    coverImage: '/images/banner-social-optimized.jpg'
  }
}

export function getEdition(year: string): Edition | undefined {
  return editions[year]
}

export function getAllEditions(): Edition[] {
  return Object.values(editions).sort((a, b) =>
    parseInt(b.year) - parseInt(a.year)
  )
}
