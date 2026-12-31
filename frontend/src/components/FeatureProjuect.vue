<template>
  <section id="projects" class="border-t border-color-border bg-surface">
    <div class="mx-auto max-w-[1400px] px-5 py-16 md:px-8 lg:px-12 lg:py-20">
      <div class="mb-12 border-b border-color-border pb-8">
        <h2 class="font-serif text-[42px] font-semibold leading-[1.12] tracking-[-0.025em]">Projects</h2>
      </div>

      <article v-for="project in projects" :key="project.name"
        class="grid items-center gap-8 border-b border-color-border py-12 last:border-b-0 lg:grid-cols-2 lg:gap-12 lg:py-14">
        <figure>
          <div class="aspect-[16/10] overflow-hidden rounded-md border border-color-border bg-background">
            <img :src="project.image" :alt="`${project.name} illustrative interface concept`"
              class="h-full w-full object-cover" width="800" height="500">
          </div>
          <figcaption class="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-text-tertiary">
            Illustrative interface concept — not a product screenshot
          </figcaption>
        </figure>

        <div>
          <h3 class="font-serif text-[32px] font-semibold leading-[1.12] tracking-[-0.025em]">{{ project.name }}</h3>
          <p class="mt-2 text-sm font-medium text-text-primary">{{ project.role }}</p>
          <p class="mt-4 max-w-[580px] text-base leading-7 text-text-secondary">{{ project.description }}</p>
          <div class="mt-5 flex flex-wrap gap-2">
            <span v-for="technology in project.technologies" :key="technology.name"
              class="inline-flex items-center gap-2 rounded-sm border border-color-border px-3 py-1.5 font-mono text-xs text-text-secondary">
              <BrandIcon v-if="technology.icon" :icon="technology.icon" colored />
              <span>{{ technology.name }}</span>
            </span>
          </div>
          <ul class="mt-6 space-y-2 text-[0.95rem] text-text-secondary">
            <li v-for="feature in project.features" :key="feature" class="flex gap-3">
              <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"></span>
              <span>{{ feature }}</span>
            </li>
          </ul>
          <RouterLink :to="`/projects/${project.slug}`" class="mt-7 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4" style="color: var(--color-signal)">View Case Study <span aria-hidden="true">→</span></RouterLink>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  siDocker,
  siLivekit,
  siNestjs,
  siPostgresql,
  siPrisma,
  siReact,
  siRedis,
  siTypeorm,
  siVuedotjs
} from 'simple-icons'
import BrandIcon from '@/components/BrandIcon.vue'
import classroomCastPreview from '@/assets/illustrations/classroomcast-preview.svg'
import hrManagementPreview from '@/assets/illustrations/hr-management-preview.svg'
import jobPortalPreview from '@/assets/illustrations/job-portal-preview.svg'

const projects = [
  {
    slug: 'classroomcast',
    name: 'ClassroomCast',
    role: 'Team project · DevOps & Infrastructure Engineer',
    image: classroomCastPreview,
    description: 'A real-time classroom platform combining live communication with local network management.',
    technologies: [
      { name: 'NestJS', icon: siNestjs },
      { name: 'React', icon: siReact },
      { name: 'LiveKit', icon: siLivekit },
      { name: 'PostgreSQL', icon: siPostgresql },
      { name: 'Redis', icon: siRedis },
      { name: 'Docker', icon: siDocker }
    ],
    features: [
      'Set up Docker Compose services for development.',
      'Configured self-hosted LiveKit and HTTPS for cross-device broadcasting.',
      'Tested DNS filtering and worked on network restriction workflows.'
    ]
  },
  {
    slug: 'hr-management-system',
    name: 'HR Management System',
    role: 'Internship project · Full-Stack Developer',
    image: hrManagementPreview,
    description: 'An HR management system focused on recruitment workflows, candidate management, and interview coordination.',
    technologies: [
      { name: 'NestJS', icon: siNestjs },
      { name: 'React', icon: siReact },
      { name: 'PostgreSQL', icon: siPostgresql },
      { name: 'Prisma', icon: siPrisma },
      { name: 'Docker', icon: siDocker }
    ],
    features: [
      'Candidate and application management.',
      'Interview scheduling.',
      'Role-based access control.',
      'Recruitment analytics.',
      'Excel data export.'
    ]
  },
  {
    slug: 'job-portal',
    name: 'Job Portal',
    role: 'Academic team project · Full-Stack Developer',
    image: jobPortalPreview,
    description: 'A job matching platform connecting candidates and employers through job posting, applications, and recruitment workflows.',
    technologies: [
      { name: 'NestJS', icon: siNestjs },
      { name: 'Vue.js', icon: siVuedotjs },
      { name: 'TypeORM', icon: siTypeorm },
      { name: 'PostgreSQL', icon: siPostgresql }
    ],
    features: [
      'Built student and employer profiles with administrator verification.',
      'Developed email-based account recovery.',
      'Built job interfaces and saved-job retrieval.'
    ]
  }
]
</script>
