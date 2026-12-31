export interface Project {
  slug: string
  name: string
  subtitle: string
  type: string
  role: string
  period: string
  overview: string
  context: string
  contributions: string[]
  stories: { title: string; paragraphs: string[] }[]
  technologies: { role: string; items: string }[]
}

export const projects: Project[] = [
  {
    slug: 'classroomcast',
    name: 'ClassroomCast',
    subtitle: 'A real-time classroom platform combining application services, media communication, and local network infrastructure.',
    type: 'Team project',
    role: 'DevOps & infrastructure',
    period: '2026',
    overview: 'ClassroomCast is a platform for classroom broadcasting and network management. Teachers and students use it across devices on a local network.',
    context: 'The project needed a development environment that brought the application, database, and media services together. The team also needed to test classroom broadcasting from devices other than the development machine.',
    contributions: [
      'I set up the team’s development environment with Docker Compose, bringing database, cache, and media services together.',
      'I configured self-hosted LiveKit and HTTPS access for cross-device testing.',
      'I deployed and tested AdGuard Home for DNS-based filtering and worked on workflows to apply and verify network restrictions.'
    ],
    stories: [{
      title: 'Making media available on the local network',
      paragraphs: [
        'Testing from multiple classroom devices required secure access to the application as well as a reachable media server. In the LAN development setup, Nginx terminates HTTPS and Vite forwards application requests and LiveKit signaling.',
        'The browser connects directly to LiveKit for WebRTC media, keeping that traffic separate from the application API. This setup let the team test broadcasting across devices on the local network.'
      ]
    }],
    technologies: [
      { role: 'Application', items: 'React · NestJS' },
      { role: 'Data', items: 'PostgreSQL · Redis' },
      { role: 'Media', items: 'LiveKit · WebRTC' },
      { role: 'Infrastructure', items: 'Docker Compose · Nginx · AdGuard Home' }
    ]
  },
  {
    slug: 'hr-management-system',
    name: 'HR Management System',
    subtitle: 'Recruitment workflows for candidates and hiring teams.',
    type: 'Internship project · Ancle Hai',
    role: 'Full-stack developer intern',
    period: 'July 2026 – October 2026',
    overview: 'A recruitment system used to manage candidates, applications, interviews, evaluations, and hiring decisions.',
    context: 'Candidates needed a way to find vacancies and submit CVs. The hiring team needed to follow each application through interviews and decisions, with access appropriate to each role.',
    contributions: [
      'I integrated a Telegram Bot and Mini App for browsing vacancies, applying, and uploading CVs.',
      'I developed recruitment workflows and NestJS APIs with role-based permissions and validation.',
      'I integrated CV storage, built Excel reporting, and supported staging and production deployment.'
    ],
    stories: [{
      title: 'Following an application through recruitment',
      paragraphs: [
        'The system keeps a candidate separate from their applications: an application belongs to a candidate, while an interview belongs to a particular application. This lets the recruitment workflow follow an application through interviews and hiring decisions.',
        'My work on the workflow included candidate tracking, interviews, evaluations, and hiring decisions. I implemented permission and validation checks alongside those actions so the workflow could be used according to staff roles.'
      ]
    }],
    technologies: [
      { role: 'Frontend', items: 'Next.js · React · Telegram Mini App' },
      { role: 'Backend', items: 'NestJS · Prisma' },
      { role: 'Data & storage', items: 'PostgreSQL · Supabase' },
      { role: 'Infrastructure', items: 'Docker · Linux · Nginx · GitHub Actions · Cloudflare' },
      { role: 'External services', items: 'Telegram' }
    ]
  },
  {
    slug: 'job-portal',
    name: 'Job Portal',
    subtitle: 'A platform connecting students and employers.',
    type: 'Academic team project',
    role: 'Full-stack developer',
    period: '2026',
    overview: 'Job Portal connects students with employers and job opportunities. It includes profiles, job listings, applications, and administrator verification.',
    context: 'Students need to register, find opportunities, and return to jobs they have saved. Employers maintain profiles and listings; administrators review student identity documents.',
    contributions: [
      'I implemented student and employer profile modules, including registration, identity document uploads, and administrator verification.',
      'I built job posting and detail interfaces and implemented saved-job retrieval.'
    ],
    stories: [{
      title: 'Account recovery',
      paragraphs: [
        'I developed an email-based recovery flow for users who need to reset their password. The backend exposes separate steps to request a verification code, verify it, and submit a new password.',
        'The flow connects the account interface to the authentication service and email delivery, giving users a way to recover access without creating another account.'
      ]
    }],
    technologies: [
      { role: 'Frontend', items: 'Vue 3' },
      { role: 'Backend', items: 'NestJS · TypeORM' },
      { role: 'Database', items: 'PostgreSQL' },
      { role: 'External services', items: 'Email for account recovery' }
    ]
  }
]
