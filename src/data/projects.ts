import type { Project } from './types'

export const projects: readonly Project[] = [
  {
    id: 'ecomm-microservices',
    title: 'Distributed Multi-Seller Marketplace',
    subtitle: 'Personal project · Microservices architecture',
    category: 'backend',
    summary:
      'Event-driven e-commerce backend split into Auth, Products, Cart, and Orders services using polyglot persistence and asynchronous messaging.',
    highlights: [
      'Service decomposition with isolated databases (PostgreSQL and MongoDB) and Redis cache invalidation.',
      'Asynchronous inter-service communication over RabbitMQ with saga/outbox patterns.',
      'JWT-based RBAC and containerized local setup via Docker Compose.',
    ],
    stack: [
      'Node.js',
      'TypeScript',
      'Express',
      'RabbitMQ',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Docker',
    ],
    repoUrl: 'https://github.com/rushikesh-surve/ecomm-node-microservice',
    featured: true,
  },
  {
    id: 'diageo-sales-kpi',
    title: 'Sales KPI & Reporting Platform',
    subtitle: 'Production client system · Backend refactor',
    category: 'backend',
    summary:
      'Enterprise sales performance backend refactored from a monolith into a clean 3-layer architecture with automated PDF and CSV workflows.',
    highlights: [
      'Introduced 9 repository classes and separated controllers, services, and repositories.',
      'Implemented 10-minute TTL password-reset tokens, admin-override resets, and bulk CSV import validation.',
      'Built quarterly dashboard reporting APIs and Puppeteer-based PDF report generation.',
    ],
    stack: [
      'Node.js',
      'TypeScript',
      'Express.js',
      'Prisma',
      'PostgreSQL',
      'JWT',
      'Puppeteer',
    ],
    featured: true,
  },
  {
    id: 'exam-prep-platform',
    title: 'Healthcare Exam Simulation Platform',
    subtitle: 'Production client system · Full-stack',
    category: 'fullstack',
    summary:
      'NCLEX-RN exam preparation platform featuring timed clinical simulations, branching scenarios, payments, and video progress tracking.',
    highlights: [
      'Built timed attempt lifecycles, automated scoring, and branching decision scenarios.',
      'Integrated Stripe checkout webhooks, Mux media tracking, and Clerk single-session enforcement.',
      'Implemented type-safe tRPC routers and Vitest coverage across core modules.',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'tRPC',
      'Prisma',
      'PostgreSQL',
      'Stripe',
      'Clerk',
      'Mux',
      'Vitest',
    ],
    featured: true,
  },
  {
    id: 'jobconnect',
    title: 'JobConnect — Job Portal Backend',
    subtitle: 'Personal project · REST API',
    category: 'backend',
    summary:
      'Spring Boot backend for a candidate/recruiter job portal with role-based access, resume upload, filtering, and email alerts.',
    highlights: [
      'Role-based permissions for Candidate and Recruiter accounts using Spring Security and JWT.',
      'Resume file handling, search filtering, and OpenAPI documentation via Swagger.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'MySQL', 'JWT', 'Swagger'],
    featured: false,
  },
  {
    id: 'vocal',
    title: 'VoCal — Voice-Activated Scientific Calculator',
    subtitle: 'Published research paper & registered copyright',
    category: 'mobile',
    summary:
      'Android scientific calculator supporting voice interaction in English and Hindi using speech-to-text and text-to-speech APIs.',
    highlights: [
      'Co-built multilingual voice input/output parsing for scientific expressions.',
      'Resulted in a published research paper and registered software copyright.',
    ],
    stack: ['Java', 'Android Studio', 'Speech-to-Text', 'Text-to-Speech'],
    featured: true,
  },
]
