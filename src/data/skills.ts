import type { SkillGroup } from './types';

/** Only technologies that are actually used. Describe areas of practice, not expert levels. */
export const skillGroups: SkillGroup[] = [
  {
    id: 'ai',
    icon: 'sparkles',
    title: { de: 'KI & KI-gestützte Entwicklung', en: 'AI & AI-assisted development' },
    description: {
      de: 'Täglicher Einsatz von KI-Werkzeugen in der Entwicklung und Integration in Anwendungen.',
      en: 'Everyday use of AI tools in development, and integrating AI into applications.',
    },
    items: {
      de: [
        'Claude',
        'Claude Code',
        'ChatGPT',
        'KI-gestützte Softwareentwicklung',
        'Prompt Engineering',
        'KI-Integration',
      ],
      en: [
        'Claude',
        'Claude Code',
        'ChatGPT',
        'AI-assisted software development',
        'Prompt engineering',
        'AI integration',
      ],
    },
  },
  {
    id: 'software',
    icon: 'code',
    title: { de: 'Software & Integrationen', en: 'Software & integrations' },
    description: {
      de: 'Technologien, mit denen ich Anwendungen und Schnittstellen baue.',
      en: 'Technologies I use to build applications and interfaces.',
    },
    items: {
      de: ['React', 'TypeScript', 'REST-APIs', 'PostgreSQL', 'Git und GitHub'],
      en: ['React', 'TypeScript', 'REST APIs', 'PostgreSQL', 'Git and GitHub'],
    },
  },
  {
    id: 'cloud',
    icon: 'cloud',
    title: { de: 'Cloud & Infrastruktur', en: 'Cloud & infrastructure' },
    description: {
      de: 'Plattformen und Abläufe, mit denen ich Anwendungen veröffentliche.',
      en: 'Platforms and workflows I use to ship applications.',
    },
    items: {
      de: ['Cloudflare Workers', 'Cloudflare Pages', 'Neon', 'CI/CD-Workflows', 'Cloud-Deployment'],
      en: ['Cloudflare Workers', 'Cloudflare Pages', 'Neon', 'CI/CD workflows', 'Cloud deployment'],
    },
  },
  {
    id: 'practical',
    icon: 'wrench',
    title: { de: 'Weitere praktische Fähigkeiten', en: 'Additional practical skills' },
    description: {
      de: 'Bereiche, in denen ich in Projekten praktische Erfahrung gesammelt habe.',
      en: 'Areas where I have gained hands-on experience through projects.',
    },
    items: {
      de: [
        'Website-Entwicklung',
        'Technische SEO',
        'Softwaretests',
        'Fehleranalyse in Anwendungen',
      ],
      en: [
        'Website development',
        'Technical SEO',
        'Software testing',
        'Application troubleshooting',
      ],
    },
  },
];
