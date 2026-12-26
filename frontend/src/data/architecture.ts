export interface ArchitectureNode { id: string; label: string; detail: string; description: string; x: number; y: number }
export interface ArchitectureEdge { from: string; to: string; label: string; path: string; labelX: number; labelY: number; bidirectional?: boolean }
export interface Architecture { title: string; description: string; height: number; nodes: ArchitectureNode[]; edges: ArchitectureEdge[]; note: string }

// Coordinates describe the actual service boundaries, separately from the diagram presentation.
export const architectures: Record<string, Architecture> = {
  classroomcast: {
    title: 'ClassroomCast · LAN development',
    description: 'Application traffic, signaling, and media take different paths across the classroom network.', height: 625,
    nodes: [
      { id: 'browser', label: 'Classroom client', detail: 'React / browser', description: 'The React client requests a media grant and connects to LiveKit.', x: 135, y: 15 },
      { id: 'proxy', label: 'Nginx + Vite', detail: 'LAN HTTPS / proxy', description: 'In LAN development Nginx terminates TLS, and Vite proxies API requests and LiveKit signaling.', x: 135, y: 130 },
      { id: 'api', label: 'NestJS API', detail: 'Sessions / grants', description: 'The API manages application requests and issues room-scoped LiveKit tokens.', x: 135, y: 245 },
      { id: 'data', label: 'PostgreSQL', detail: 'Prisma database', description: 'The application uses PostgreSQL for persistent application data.', x: 20, y: 380 },
      { id: 'redis', label: 'Redis', detail: 'Transient state', description: 'The NestJS application has a Redis service, including rate limiting.', x: 250, y: 380 },
      { id: 'livekit', label: 'LiveKit', detail: 'Media server', description: 'WebRTC media flows directly between the client and LiveKit, not through the NestJS API or HTTPS proxy.', x: 250, y: 520 }
    ],
    edges: [
      { from: 'browser', to: 'proxy', label: 'HTTPS', path: 'M210 77 V125', labelX: 220, labelY: 105 },
      { from: 'proxy', to: 'api', label: '/api · HTTP / WS', path: 'M210 192 V240', labelX: 220, labelY: 221 },
      { from: 'api', to: 'data', label: 'Prisma', path: 'M175 307 V345 H95 V375', labelX: 45, labelY: 338 },
      { from: 'api', to: 'redis', label: 'Redis', path: 'M245 307 V345 H325 V375', labelX: 283, labelY: 338 },
      { from: 'proxy', to: 'livekit', label: 'signaling · WS', path: 'M285 161 H430 V495 H325 V515', labelX: 323, labelY: 487 },
      { from: 'browser', to: 'livekit', label: 'WebRTC media · direct', path: 'M285 46 H460 V551 H405', labelX: 300, labelY: 36, bidirectional: true }
    ],
    note: 'LAN development topology from the Nginx, Vite and Compose configuration. AdGuard Home is separate DNS infrastructure and is not on the media path.'
  },
  'hr-management-system': {
    title: 'Recruitment system · application boundaries',
    description: 'The HR dashboard and Telegram Mini App connect to recruitment services and their data stores.', height: 470,
    nodes: [
      { id: 'dashboard', label: 'HR dashboard', detail: 'Next.js / React', description: 'The HR dashboard provides recruitment and reporting interfaces.', x: 20, y: 15 },
      { id: 'telegram', label: 'Telegram', detail: 'Bot / Mini App', description: 'Candidates browse vacancies, apply and upload CVs using Telegram.', x: 270, y: 15 },
      { id: 'api', label: 'NestJS API', detail: 'Recruitment modules', description: 'Candidates, applications, interviews, Telegram and export are separate modules. JWT and role guards are registered globally.', x: 145, y: 175 },
      { id: 'db', label: 'PostgreSQL', detail: 'Prisma', description: 'The Prisma schema links each application to a candidate and each interview to an application.', x: 20, y: 345 },
      { id: 'files', label: 'Supabase', detail: 'CV storage', description: 'The application integrates Supabase storage for uploaded files, including CVs.', x: 270, y: 345 }
    ],
    edges: [
      { from: 'dashboard', to: 'api', label: 'API requests', path: 'M95 77 V120 H190 V170', labelX: 8, labelY: 108 },
      { from: 'telegram', to: 'api', label: 'candidate workflow', path: 'M345 77 V120 H250 V170', labelX: 353, labelY: 108 },
      { from: 'api', to: 'db', label: 'Prisma', path: 'M190 237 V290 H95 V340', labelX: 48, labelY: 283 },
      { from: 'api', to: 'files', label: 'files', path: 'M250 237 V290 H345 V340', labelX: 310, labelY: 283 }
    ],
    note: 'Reporting and role checks are part of the application rather than separate services.'
  },
  'job-portal': {
    title: 'Job Portal · application boundaries',
    description: 'The Vue client uses NestJS modules, with PostgreSQL, email and file-service integrations.', height: 495,
    nodes: [
      { id: 'client', label: 'Web client', detail: 'Vue 3', description: 'The Vue application contains student, employer, jobs and administrator views.', x: 145, y: 15 },
      { id: 'api', label: 'NestJS API', detail: 'Auth / posts / users', description: 'NestJS registers authentication, users, posts, applications, uploads and other modules.', x: 145, y: 135 },
      { id: 'db', label: 'PostgreSQL', detail: 'TypeORM', description: 'TypeORM configures PostgreSQL and loads entity models for the backend.', x: 20, y: 280 },
      { id: 'files', label: 'File service', detail: 'Uploads', description: 'The backend includes a service for uploading and fetching files from a separate file service.', x: 270, y: 280 },
      { id: 'email', label: 'Email', detail: 'Nodemailer', description: 'The backend email service uses Nodemailer for messages including recovery emails.', x: 145, y: 395 }
    ],
    edges: [
      { from: 'client', to: 'api', label: 'HTTP API', path: 'M220 77 V130', labelX: 230, labelY: 108 },
      { from: 'api', to: 'db', label: 'TypeORM', path: 'M180 197 V240 H95 V275', labelX: 38, labelY: 233 },
      { from: 'api', to: 'files', label: 'file requests', path: 'M260 197 V240 H345 V275', labelX: 297, labelY: 233 },
      { from: 'api', to: 'email', label: 'email', path: 'M220 197 V390', labelX: 230, labelY: 360 }
    ],
    note: 'The backend also provides modules for applications, notifications, and administration.'
  }
}
