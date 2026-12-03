import type { Project } from '../types';

export const erfolgErleben: Project = {
  slug: 'erfolg-erleben',
  name: 'Erfolg Erleben',
  status: 'live',
  icon: 'website',
  order: 2,
  website: 'https://erfolg-erleben.com',
  repository: { visibility: 'private' },
  technologies: ['Cloudflare', 'Technical SEO', 'Responsive design', 'Online booking'],
  screenshots: [],
  content: {
    de: {
      categories: ['Webentwicklung', 'SEO', 'Cloud-Hosting'],
      summary:
        'Professionelle Website für ein Nachhilfeunternehmen mit Online-Terminbuchung, Suchmaschinenoptimierung und Blog mit Bildungsinhalten, gehostet bei Cloudflare.',
      problem:
        'Ein Nachhilfeunternehmen braucht eine Website, die Eltern und Schüler zuverlässig finden, auf dem Smartphone gut bedienen und über die sie ohne Rückfragen einen Termin buchen können.',
      solution:
        'Die Website verbindet ein responsives Design mit Online-Terminbuchung, die Buchungsregeln und Verfügbarkeiten berücksichtigt. Technische SEO, Performance-Optimierung und ein Blog mit Bildungsinhalten verbessern die Auffindbarkeit.',
      features: [
        'Online-Terminbuchung',
        'Responsives Website-Design',
        'Suchmaschinenoptimierung',
        'Blog mit Bildungsinhalten',
        'Performance-Optimierung',
        'Hosting bei Cloudflare',
        'Terminregeln und Verwaltung von Verfügbarkeiten',
      ],
      businessProblems: [
        {
          problem: 'Terminabsprachen kosten Zeit und laufen über viele Einzelnachrichten.',
          solution:
            'Online-Terminbuchung mit festgelegten Terminregeln und Verfügbarkeiten, sodass Anfragen direkt zu passenden Terminen führen.',
        },
        {
          problem: 'Interessierte Familien sollen das Angebot über die Suche finden.',
          solution:
            'Technische SEO und ein Blog mit Bildungsinhalten, die relevante Themen verständlich aufbereiten.',
        },
        {
          problem: 'Ein großer Teil der Besucher nutzt das Smartphone.',
          solution:
            'Ein responsives Design, das auf kleinen wie großen Bildschirmen gut bedienbar bleibt.',
        },
        {
          problem: 'Langsame Seiten kosten Besucher und verschlechtern die Auffindbarkeit.',
          solution: 'Performance-Optimierung und schlankes Hosting über Cloudflare.',
        },
      ],
      architecture: {
        intro: 'Vereinfachte Übersicht der Bausteine der Website.',
        layers: [
          {
            title: 'Website & Inhalte',
            description:
              'Responsive Seiten und ein Blog mit Bildungsinhalten, strukturiert für Suchmaschinen.',
            tech: 'Responsive Design · Technical SEO',
          },
          {
            title: 'Buchung & Terminregeln',
            description:
              'Online-Terminbuchung mit Regeln zur Verfügbarkeit, damit nur passende Termine buchbar sind.',
            tech: 'Online-Buchung',
          },
          {
            title: 'Hosting & Auslieferung',
            description: 'Schnelle Auslieferung der Website über Cloudflare.',
            tech: 'Cloudflare',
          },
        ],
      },
      challenges: [
        {
          title: 'Buchbare Termine korrekt abbilden',
          text: 'Verfügbarkeiten und Terminregeln müssen so modelliert sein, dass Besucher nur Termine sehen, die tatsächlich möglich sind.',
        },
        {
          title: 'Sichtbarkeit und Geschwindigkeit verbinden',
          text: 'Gute Auffindbarkeit verlangt strukturierte Inhalte und schnelle Ladezeiten. Beides muss zusammen gedacht werden.',
        },
      ],
      lessons: [
        'Eine Website ist dann erfolgreich, wenn sie ein konkretes Geschäftsproblem löst, nicht nur gut aussieht.',
        'SEO und Performance lassen sich am besten von Beginn an mitplanen.',
        'Klare Terminregeln reduzieren Rückfragen und Verwaltungsaufwand.',
      ],
      disclosure: 'Der Quellcode dieses Projekts ist nicht öffentlich.',
    },
    en: {
      categories: ['Web Development', 'SEO', 'Cloud Hosting'],
      summary:
        'A professional website for a tutoring business with online appointment booking, search engine optimization and an educational blog, hosted on Cloudflare.',
      problem:
        'A tutoring business needs a website that parents and students can reliably find, use comfortably on a phone, and book an appointment on without further back-and-forth.',
      solution:
        'The website combines a responsive design with online appointment booking that respects scheduling rules and availability. Technical SEO, performance optimization and an educational blog improve discoverability.',
      features: [
        'Online appointment booking',
        'Responsive website design',
        'Search engine optimization',
        'Educational blog content',
        'Performance optimization',
        'Cloudflare hosting',
        'Scheduling rules and availability management',
      ],
      businessProblems: [
        {
          problem: 'Arranging appointments takes time and runs through many individual messages.',
          solution:
            'Online booking with defined scheduling rules and availability, so requests lead straight to suitable appointments.',
        },
        {
          problem: 'Interested families should be able to find the offer through search.',
          solution:
            'Technical SEO and an educational blog that explains relevant topics in an accessible way.',
        },
        {
          problem: 'A large share of visitors use their phone.',
          solution: 'A responsive design that stays easy to use on small and large screens alike.',
        },
        {
          problem: 'Slow pages lose visitors and hurt discoverability.',
          solution: 'Performance optimization and lean hosting on Cloudflare.',
        },
      ],
      architecture: {
        intro: 'A simplified overview of the building blocks of the website.',
        layers: [
          {
            title: 'Website & content',
            description: 'Responsive pages and an educational blog, structured for search engines.',
            tech: 'Responsive design · Technical SEO',
          },
          {
            title: 'Booking & scheduling rules',
            description:
              'Online appointment booking with availability rules, so only suitable slots can be booked.',
            tech: 'Online booking',
          },
          {
            title: 'Hosting & delivery',
            description: 'Fast delivery of the website through Cloudflare.',
            tech: 'Cloudflare',
          },
        ],
      },
      challenges: [
        {
          title: 'Modelling bookable slots correctly',
          text: 'Availability and scheduling rules have to be modelled so that visitors only see appointments that are actually possible.',
        },
        {
          title: 'Combining visibility and speed',
          text: 'Good discoverability needs structured content and fast load times. Both have to be considered together.',
        },
      ],
      lessons: [
        'A website succeeds when it solves a concrete business problem, not just when it looks good.',
        'SEO and performance are best planned in from the start.',
        'Clear scheduling rules reduce follow-up questions and administrative effort.',
      ],
      disclosure: 'The source code of this project is not public.',
    },
  },
};
