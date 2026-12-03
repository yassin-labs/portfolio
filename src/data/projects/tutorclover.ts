import type { Project } from '../types';

export const tutorclover: Project = {
  slug: 'tutorclover',
  name: 'TutorClover',
  status: 'live',
  icon: 'platform',
  order: 1,
  website: 'https://tutorclover.com',
  repository: { visibility: 'private' },
  technologies: [
    'React',
    'TypeScript',
    'Cloudflare Workers',
    'Cloudflare Pages',
    'Neon PostgreSQL',
    'GitHub',
    'REST APIs',
    'Claude Code',
  ],
  screenshots: [],
  content: {
    de: {
      categories: ['SaaS', 'KI-Integration', 'Cloud-Infrastruktur'],
      summary:
        'Cloudbasierte Verwaltungsplattform für Nachhilfeunternehmen: von Schüler- und Lehrerverwaltung über Terminplanung und Abrechnung bis zu einem KI-gestützten Assistenten für die Administration.',
      problem:
        'Nachhilfeunternehmen müssen Schüler, Lehrkräfte, Unterrichtstermine, Anwesenheit und Abrechnung gleichzeitig im Blick behalten. Oft verteilt sich das auf mehrere getrennte Werkzeuge. Das kostet Zeit und macht Fehler wahrscheinlicher.',
      solution:
        'TutorClover bündelt diese Aufgaben in einer Webanwendung mit rollenbasierten Bereichen für Administration, Lehrkräfte und Schüler. Eine modulare Architektur hält die Anwendung erweiterbar, ein KI-gestützter Assistent unterstützt bei administrativen Aufgaben.',
      features: [
        'Verwaltung von Schülern und Lehrkräften',
        'Terminplanung für Unterrichtsstunden',
        'Anwesenheitserfassung',
        'Abonnement- und Abrechnungsverwaltung',
        'Administrations-Dashboards',
        'Lehrer-Dashboard',
        'Schülerportal',
        'KI-gestützte Unterstützung in der Administration',
        'Rollenbasierter Zugriff',
        'API-Integrationen',
        'Modulare Anwendungsarchitektur',
      ],
      experience: [
        'KI-gestützte Softwareentwicklung',
        'Datenbankgestützte Anwendungen',
        'API-Integration',
        'Cloud-Deployments',
        'Automatisierte Tests',
        'CI/CD-Workflows',
        'Datenbankmigrationen',
        'Anwendungssicherheit',
      ],
      architecture: {
        intro:
          'Vereinfachte, bewusst allgemein gehaltene Übersicht. Interne Details der Infrastruktur werden nicht veröffentlicht.',
        layers: [
          {
            title: 'Weboberfläche',
            description:
              'Eine React-Anwendung in TypeScript mit getrennten Bereichen für Administration, Lehrkräfte und Schüler.',
            tech: 'React · TypeScript · Cloudflare Pages',
          },
          {
            title: 'API-Schicht',
            description:
              'REST-APIs, die Geschäftslogik und rollenbasierte Zugriffsprüfungen bündeln und Integrationen anbinden.',
            tech: 'REST · Cloudflare Workers',
          },
          {
            title: 'Datenhaltung',
            description:
              'Relationale Daten in einer verwalteten PostgreSQL-Datenbank. Schemaänderungen laufen über versionierte Migrationen.',
            tech: 'Neon PostgreSQL',
          },
          {
            title: 'KI-Unterstützung',
            description:
              'Ein KI-gestützter Assistent für administrative Aufgaben, über die API-Schicht angebunden.',
            tech: 'KI-Integration',
          },
          {
            title: 'Entwicklung & Auslieferung',
            description:
              'Versionsverwaltung, automatisierte Tests und CI/CD-Workflows für nachvollziehbare Releases.',
            tech: 'GitHub · CI/CD',
          },
        ],
      },
      challenges: [
        {
          title: 'Rollen und Berechtigungen',
          text: 'Administration, Lehrkräfte und Schüler sehen unterschiedliche Daten und dürfen unterschiedliche Aktionen ausführen. Zugriffsregeln müssen konsequent in der API durchgesetzt werden und dürfen nicht nur in der Oberfläche versteckt sein.',
        },
        {
          title: 'Konsistente Daten bei Abrechnung und Anwesenheit',
          text: 'Termine, Anwesenheit und Abonnements hängen fachlich zusammen. Das Datenmodell muss diese Zusammenhänge sauber abbilden, damit Auswertungen und Abrechnung nachvollziehbar bleiben.',
        },
        {
          title: 'Datenbank sicher weiterentwickeln',
          text: 'Mit wachsendem Funktionsumfang ändert sich das Schema. Versionierte Migrationen und automatisierte Tests machen solche Änderungen kontrollierbar.',
        },
        {
          title: 'KI-Unterstützung sinnvoll begrenzen',
          text: 'Ein KI-Assistent soll im Alltag helfen, ohne unkontrolliert auf Daten zuzugreifen. Dafür braucht es klare Zuständigkeiten und die gleichen Zugriffsregeln wie für alle anderen Funktionen.',
        },
      ],
      lessons: [
        'KI-gestützte Entwicklung beschleunigt die Umsetzung. Die Qualität hängt aber von klaren Anforderungen, Code-Reviews und Tests ab.',
        'Kleine, modulare Bausteine lassen sich leichter testen, austauschen und erweitern.',
        'CI/CD und Migrationen machen Änderungen an datenbankgestützten Anwendungen deutlich weniger riskant.',
        'Sicherheit gehört von Anfang an ins Design und lässt sich nicht nachträglich aufsetzen.',
      ],
      disclosure:
        'Der Quellcode von TutorClover ist proprietär und nicht öffentlich. Auf dieser Seite werden bewusst keine internen Infrastrukturdetails, Zugangsdaten oder Kundendaten gezeigt.',
    },
    en: {
      categories: ['SaaS', 'AI Integration', 'Cloud Infrastructure'],
      summary:
        'A cloud-based management platform for tutoring businesses: from student and teacher management through lesson scheduling and billing to an AI-powered assistant for administrative work.',
      problem:
        'Tutoring businesses have to keep track of students, teachers, lessons, attendance and billing at the same time. This often ends up spread across several separate tools, which costs time and makes mistakes more likely.',
      solution:
        'TutorClover brings these tasks together in one web application with role-based areas for administrators, teachers and students. A modular architecture keeps the application easy to extend, and an AI-powered assistant supports administrative tasks.',
      features: [
        'Student and teacher management',
        'Lesson scheduling',
        'Attendance tracking',
        'Subscription and billing management',
        'Administrative dashboards',
        'Teacher dashboard',
        'Student portal',
        'AI-powered administrative assistance',
        'Role-based access',
        'API integrations',
        'Modular application architecture',
      ],
      experience: [
        'AI-assisted software development',
        'Database-backed applications',
        'API integration',
        'Cloud deployments',
        'Automated testing',
        'CI/CD workflows',
        'Database migrations',
        'Application security',
      ],
      architecture: {
        intro:
          'A simplified, intentionally high-level overview. Internal infrastructure details are not published.',
        layers: [
          {
            title: 'Web interface',
            description:
              'A React application written in TypeScript, with separate areas for administrators, teachers and students.',
            tech: 'React · TypeScript · Cloudflare Pages',
          },
          {
            title: 'API layer',
            description:
              'REST APIs that bundle business logic and role-based access checks, and connect integrations.',
            tech: 'REST · Cloudflare Workers',
          },
          {
            title: 'Data storage',
            description:
              'Relational data in a managed PostgreSQL database. Schema changes go through versioned migrations.',
            tech: 'Neon PostgreSQL',
          },
          {
            title: 'AI assistance',
            description:
              'An AI-powered assistant for administrative tasks, connected through the API layer.',
            tech: 'AI integration',
          },
          {
            title: 'Development & delivery',
            description:
              'Version control, automated tests and CI/CD workflows for traceable releases.',
            tech: 'GitHub · CI/CD',
          },
        ],
      },
      challenges: [
        {
          title: 'Roles and permissions',
          text: 'Administrators, teachers and students see different data and may perform different actions. Access rules have to be enforced consistently in the API, not just hidden in the interface.',
        },
        {
          title: 'Consistent data for billing and attendance',
          text: 'Lessons, attendance and subscriptions are closely related. The data model has to reflect these relationships cleanly so that reports and billing stay traceable.',
        },
        {
          title: 'Evolving the database safely',
          text: 'The schema changes as features grow. Versioned migrations and automated tests make those changes controllable.',
        },
        {
          title: 'Keeping AI assistance within bounds',
          text: 'An AI assistant should help with day-to-day work without accessing data in an uncontrolled way. That needs clear responsibilities and the same access rules as every other feature.',
        },
      ],
      lessons: [
        'AI-assisted development speeds up implementation, but quality still depends on clear requirements, code review and tests.',
        'Small, modular building blocks are easier to test, replace and extend.',
        'CI/CD and migrations make changes to database-backed applications far less risky.',
        'Security belongs in the design from the start; it is hard to add afterwards.',
      ],
      disclosure:
        'The TutorClover source code is proprietary and not public. This page deliberately shows no internal infrastructure details, credentials or customer data.',
    },
  },
};
