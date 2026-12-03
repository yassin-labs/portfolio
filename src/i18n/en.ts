import type { Dictionary } from './de';

export const en: Dictionary = {
  meta: {
    siteTitle: 'Yassin Mechergui · AI Integration & Software Development | Yassin Labs',
    siteDescription:
      'Portfolio of Yassin Mechergui (Yassin Labs) from Dortmund, Germany: practical software projects, AI integration and cloud technologies, with case studies on TutorClover and Erfolg Erleben.',
    projectTitle: '{name}: Case study | Yassin Labs',
    imprintTitle: 'Legal notice | Yassin Labs',
    imprintDescription: 'Provider identification for the portfolio of Yassin Mechergui.',
    privacyTitle: 'Privacy policy | Yassin Labs',
    privacyDescription: 'Information about how personal data is processed on this website.',
    notFoundTitle: 'Page not found | Yassin Labs',
  },
  nav: {
    home: 'Home',
    projects: 'Projects',
    skills: 'Skills',
    credentials: 'Credentials',
    about: 'About',
    contact: 'Contact',
    main: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skipToContent: 'Skip to content',
    github: 'Yassin Labs GitHub profile',
  },
  controls: {
    language: 'Language',
    languageName: { de: 'German', en: 'English' },
    theme: 'Color scheme',
    switchToLight: 'Switch to light color scheme',
    switchToDark: 'Switch to dark color scheme',
  },
  hero: {
    eyebrow: 'Yassin Labs',
    location: 'Dortmund, Germany',
    name: 'Yassin Mechergui',
    headline: 'AI Integration & Software Development',
    text: 'I build practical software solutions, integrate artificial intelligence into real-world applications, and explore modern cloud technologies.',
    ctaProjects: 'Explore my projects',
    ctaGithub: 'View GitHub',
    workingWith: 'I work with',
    visualLabel:
      'Simplified illustration of an application stack: web interface, API, database and AI assistance',
    visualNodes: {
      interface: 'Interface',
      api: 'API',
      data: 'Data',
      ai: 'AI',
      aiTech: 'Assistant',
    },
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Selected projects',
    intro:
      'Two projects I built and published, with the problems they solve and the technical decisions behind them.',
    readCaseStudy: 'Read case study',
    visitWebsite: 'Visit website',
    sourcePrivate: 'Source code not public',
    sourcePublic: 'Source code public',
    status: { live: 'Online', 'in-development': 'In development', archived: 'Archived' },
  },
  caseStudy: {
    back: 'Back to projects',
    category: 'Category',
    statusLabel: 'Status',
    problem: 'Starting point',
    solution: 'Implementation',
    features: 'Features',
    experience: 'Practical experience in this project',
    businessProblems: 'Everyday problems solved',
    architecture: 'Technical architecture',
    challenges: 'Technical challenges',
    lessons: 'Lessons learned',
    technologies: 'Technology & focus areas',
    screenshots: 'Screenshots',
    links: 'Links',
    website: 'Visit website',
    repository: 'Source code',
    repositoryPublic: 'View GitHub repository',
    problemShort: 'Problem',
    solutionShort: 'Solution',
  },
  skills: {
    eyebrow: 'Skills',
    title: 'Technologies and practical areas',
    intro:
      'These are the technologies I work with and the areas where I have gained hands-on experience in my projects. No self-rated percentages, just what I actually use.',
  },
  credentials: {
    eyebrow: 'Credentials',
    title: 'Course credentials',
    intro:
      'Completion badges from online courses, each with a verification link. These are course completions, not formal professional certifications.',
    issuer: 'Issuer',
    type: 'Type',
    issued: 'Completed on',
    verify: 'Verify credential',
    types: {
      'course-completion-badge': 'Course Completion Badge',
      certification: 'Certification',
    },
  },
  about: {
    eyebrow: 'About',
    title: 'Learning by building',
    paragraphs: [
      "I'm a self-taught developer based in Dortmund, Germany. I'm interested in artificial intelligence and modern software technologies, especially where they make a real difference in everyday applications.",
      'I learn the most when something actually has to work. That is why much of what I know comes from my own projects such as TutorClover and Erfolg Erleben, which involved roles and permissions, billing, scheduling logic and visibility in search.',
      'I work with AI-assisted development workflows, mainly Claude Code. To me, AI is a fast sparring partner, not a substitute for understanding: I define the requirements, review what gets produced, write tests and stand behind the result.',
      'Next, I want to deepen my knowledge of AI automation, cloud technologies and software integration, and apply it as part of a team.',
    ],
    principles: [
      {
        title: 'Practice over theory',
        text: 'I learn from real requirements and publish what I build.',
      },
      {
        title: 'AI with responsibility',
        text: 'AI speeds up the work. Review, testing and accountability stay with me.',
      },
      {
        title: 'Always learning',
        text: 'I keep building on my knowledge, most recently with courses on Claude and Claude Code.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's talk",
    intro:
      'I enjoy exchanging ideas about AI integration, automation and software development. You can find my code and work on GitHub.',
    github: 'GitHub',
    githubText: 'Public profile with my projects',
    email: 'Email',
    emailText: 'Write to me directly',
    linkedin: 'LinkedIn',
    linkedinText: 'Professional profile',
  },
  footer: {
    rights: 'All rights reserved.',
    imprint: 'Legal notice',
    privacy: 'Privacy',
    builtWith: 'Static website, no tracking and no cookies.',
    legalNav: 'Legal information',
  },
  external: { newTab: '(opens in a new tab)' },
  notFound: {
    title: 'Page not found',
    text: 'The page you requested does not exist.',
    back: 'Back to home page',
  },
  legal: {
    draftTitle: 'Draft, not legally reviewed',
    draftText:
      'This text is a template and is not legal advice. It has not been legally reviewed and makes no claim to completeness.',
    missingTitle: 'Required details are still missing',
    missingText: 'The following details must be added in src/data/legal.ts before publishing:',
    missingAddress: 'A postal address that can receive legal notices',
    missingEmail: 'An email address for fast electronic contact',
    notProvided: 'Not provided yet',
    translationNote:
      'This is a courtesy translation. The German version is the authoritative text under German law.',
    imprint: {
      title: 'Legal notice',
      sections: {
        provider: 'Provider information (§ 5 DDG)',
        contact: 'Contact',
        content: 'Liability for content',
        links: 'Liability for links',
      },
      address: 'Address',
      email: 'Email',
      phone: 'Phone',
      contentText:
        'As a service provider, I am responsible for my own content on these pages under the general laws. If I become aware of any legal violations, I will remove the relevant content immediately.',
      linksText:
        'This website contains links to external third-party websites over whose content I have no influence. I cannot accept any liability for this external content. The respective provider is always responsible.',
    },
    privacy: {
      title: 'Privacy policy',
      sections: [
        {
          title: 'Controller',
          paragraphs: [
            'The controller for data processing on this website is the provider named in the legal notice.',
          ],
        },
        {
          title: 'Hosting and server log files',
          paragraphs: [
            'This is a static website delivered through Cloudflare Pages. When you visit it, the hosting provider processes technically necessary connection data, for example your IP address, the date and time of access, the requested page and browser details, in order to deliver and secure the site.',
            'The legal basis is Art. 6(1)(f) GDPR (legitimate interest in secure and stable operation). Processing in the USA is possible. The specific safeguards and data processing agreements need to be reviewed before publishing.',
          ],
        },
        {
          title: 'Local storage in your browser',
          paragraphs: [
            'This website does not set cookies. Your choice of language and color scheme is stored only locally in your browser (localStorage) so it is kept for your next visit. This information is not sent to me or to third parties and is needed to display the site as you chose.',
          ],
        },
        {
          title: 'No analytics or advertising services',
          paragraphs: [
            'I do not use analytics, tracking or advertising services, and I do not load external fonts. All fonts and images are served by this website itself.',
          ],
        },
        {
          title: 'External links',
          paragraphs: [
            'This website links to external sites, for example GitHub, the project websites and the verification pages for the course credentials. When you click a link, the privacy notices of the respective provider apply. No data is sent to them beforehand.',
          ],
        },
        {
          title: 'Your rights',
          paragraphs: [
            'Under the GDPR you have the right of access, rectification, erasure, restriction of processing, data portability and objection. You can also lodge a complaint with a data protection supervisory authority.',
          ],
        },
      ],
    },
  },
};
