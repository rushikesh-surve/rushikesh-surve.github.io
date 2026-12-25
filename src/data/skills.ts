import type { SkillGroup } from './types'

export const skills: readonly SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'SQL', 'Java', 'Python'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'tRPC',
      'RabbitMQ',
      'Spring Boot',
      'Django REST',
    ],
  },
  {
    id: 'databases',
    title: 'Databases & ORMs',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Prisma ORM', 'Redis'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    id: 'tooling',
    title: 'Testing & DevOps',
    items: [
      'Jest',
      'Vitest',
      'Docker',
      'Git',
      'GitHub Actions',
      'AWS S3',
      'Winston',
    ],
  },
]
