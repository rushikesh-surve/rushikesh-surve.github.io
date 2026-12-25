import type { ExperienceItem } from './types'

export const experience: readonly ExperienceItem[] = [
  {
    id: 'dynamisch',
    role: 'Software Engineer',
    company: 'Dynamisch (acquired Shwaira Solutions)',
    location: 'Pune, India',
    period: 'Oct 2025 – Present',
    type: 'full-time',
    highlights: [
      'Refactored a monolithic Node.js/Express backend into a 3-layer architecture (Controllers, Services, Repositories), removing 1,500+ lines of controller bloat.',
      'Authored 1,932 Jest unit and integration tests across 88 test files for a healthcare platform, bringing service coverage above 85%.',
      'Evaluated headless CMS options and integrated Payload CMS 3 into Next.js App Router with dual-schema PostgreSQL isolation (16 collections) and S3 media storage.',
      'Built timed assessment workflows, Stripe checkout webhooks, Mux progress tracking, and single-session Clerk enforcement for an nursing education platform.',
    ],
    stack: [
      'Node.js',
      'TypeScript',
      'Express.js',
      'PostgreSQL',
      'Prisma',
      'Jest',
      'Next.js',
      'Payload CMS',
      'AWS S3',
    ],
  },
  {
    id: 'rubiscape',
    role: 'Django Developer Intern',
    company: 'Rubiscape',
    location: 'Pune, India',
    period: 'Sep 2025 – Oct 2025',
    type: 'internship',
    highlights: [
      'Built role-specific backend module and internal tooling APIs using Django REST Framework and PostgreSQL.',
    ],
    stack: ['Python', 'Django', 'DRF', 'PostgreSQL'],
  },
  {
    id: 'benchmark',
    role: 'Back End / Full-Stack Developer Intern',
    company: 'Benchmark IT Solutions',
    location: 'Pune, India',
    period: 'Jan 2025 – Jun 2025',
    type: 'internship',
    highlights: [
      'Built REST APIs with Spring Boot, MySQL, and JWT authentication alongside a React dashboard as part of enterprise development training.',
    ],
    stack: ['Java', 'Spring Boot', 'MySQL', 'React.js', 'JWT', 'Git'],
  },
  {
    id: 'gadre',
    role: 'Internship Trainee',
    company: 'Gadre Infotech Pvt. Ltd.',
    location: 'Ratnagiri, India',
    period: 'Jun 2023',
    type: 'internship',
    highlights: [
      'Built a desktop elevator simulation and UI logic in Python using Tkinter.',
    ],
    stack: ['Python', 'Tkinter'],
  },
]
