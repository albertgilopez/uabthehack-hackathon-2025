import { m } from "@/paraglide/messages"

export const config = {
  registrationsOpen: {
    explorer: false,    // Participants - CLOSED
    volunteer: false,   // Volunteers - CLOSED
    mentor: false,      // Mentors - CLOSED
    partner: false,     // Partners - CLOSED
    sponsor: false      // Sponsors - CLOSED
  },
  startDate: '2025-11-08T10:00:00',
  endDate: '2025-11-09T15:00:00',
  contacts: [
    {
      name: 'Laura Martin Núñez',
      phone: '+34 617 92 22 87',
      email: 'laura.martin2002@gmail.com',
      linkedin: 'https://www.linkedin.com/in/laura-martin-nu%C3%B1ez/',
    },
    {
      name: 'Aimé Moral Romero',
      phone: '+34 622 07 90 94',
      email: 'aimemr07@gmail.com',
      linkedin: 'https://www.linkedin.com/in/aime-moral/',
    },
    {
      name: 'Albert Gil López',
      phone: '+34 622 70 25 94',
      email: 'albert@albertgilopez.es',
      linkedin: 'https://www.linkedin.com/in/albertgilopez/',
    },
  ],
  players: [
    {
      name: m.explorer(),
      image: "/images/players/2025/exploradora-pirata.png",
      description: m.explorer_description(),
      link: "https://forms.office.com/e/cHy7zpqEgF",
      color: "explorer"
    },
    {
      name: m.mentor(),
      image: "/images/players/2025/mentor-pirata.png",
      description: m.mentor_description(),
      link: "https://forms.office.com/e/EQ5XQYcJZF",
      color: "mentor"
    },
    {
      name: m.volunteer(),
      image: "/images/players/2025/voluntari-pirata.png",
      description: m.volunteer_description(),
      link: "https://forms.office.com/Pages/ResponsePage.aspx?id=KUxRa5EjMUi3dITzXEW_AVMRnj7z1ulJkkylkGjPXDJUMTNUWDExMFZDWDNNWDFDNzM0SzM3S01DQy4u",
      color: "volunteer"
    },
    {
      name: m.partner(),
      image: "/images/players/2025/partner-pirata.png",
      description: m.partner_description(),
      link: "partner",
      color: "partner"
    },
    {
      name: m.sponsor(),
      image: "/images/players/2025/sponsor-pirata.png",
      description: m.sponsor_description(),
      link: "sponsor",
      color: "sponsor"
    }
  ],
  sponsors: [
    {
      name: 'Boehringer Ingelheim',
      image: '/images/logos/logo-boehringer-ingelheim-web.png',
      link: 'https://www.boehringer-ingelheim.com/',
    },
    {
      name: 'Caixa Enginyers',
      image: '/images/logos/logo-caixa-enginyers-web.png',
      link: 'https://www.caixaenginyers.com/',
    },
    {
      name: 'Caixabank Tech',
      image: '/images/logos/logo-caixabank-tech-web.png',
      link: 'https://www.caixabanktech.com/',
    },
    {
      name: 'Deloitte',
      image: '/images/logos/logo-deloitte-web.png',
      link: 'https://www.deloitte.com/global/en.html',
    },
    {
      name: 'Glovo',
      image: '/images/logos/logo-glovo-web.png',
      link: 'https://www.glovoapp.com/',
    },
    {
      name: 'Quether',
      image: '/images/logos/logo-quether-web.png',
      link: 'https://www.quether.com/',
    },
  ],
  partners: [
    {
      name: 'AINA',
      image: '/images/logos/logo-aina-web.png',
      link: 'https://projecteaina.cat/',
    },
    {
      name: 'DTIC UAB',
      image: '/images/logos/logo-dtic-uab-web.png',
      link: 'https://www.uab.cat/dtic/',
    },
    {
      name: 'GFT',
      image: '/images/logos/logo-gft-web.png',
      link: 'https://www.gft.com/',
    },
    {
      name: 'Notion',
      image: '/images/logos/logo-notion-webv2.png',
      link: 'https://www.notion.so/',
    },
  ],
  gallery: [
    {
      title: m.photographs_of_the_mond_year_edition({month: m.may(), year: '2024'}),
      image: "/images/gallery_may_2024.webp",
      alt: "UAB THE HACK! Magic Datathon Maig 2024",
      link: "https://photos.app.goo.gl/m14ApSywdjjr2xPL6"
    },
    {
      title: m.photographs_of_the_mond_year_edition({month: m.october(), year: '2024'}),
      image: "/images/gallery_oct_2024.webp",
      alt: "UAB THE HACK! Magic Datathon Octubre 2024",
      link: "https://www.flickr.com/photos/enginyeriauab/albums/72177720322125744"
    },
    {
      title: m.photographs_of_the_mond_year_edition({month: m.march(), year: '2025'}),
      image: "/images/gallery_march_2025.webp",
      alt: "UAB THE HACK! Boss Final Març 2025",
      link: "https://www.flickr.com/photos/enginyeriauab/albums/72177720324472227"
    }
  ]
}
