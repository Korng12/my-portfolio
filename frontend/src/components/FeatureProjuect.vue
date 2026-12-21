<template>
  <section id="projects" class="border-y border-color-border bg-surface">
    <div class="mx-auto max-w-[1400px] px-5 py-16 md:px-8 lg:px-12 lg:py-20">
      <div class="mb-12 border-b border-color-border pb-8">
        <p class="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">Selected Work</p>
        <h2 class="mt-3 font-serif text-[42px] font-semibold leading-[1.12] tracking-[-0.025em]">Featured Projects</h2>
      </div>

      <article v-for="(project, index) in projects" :key="project.name"
        :id="`project-${index + 1}`"
        class="grid items-center gap-8 border-b border-color-border py-12 last:border-b-0 lg:grid-cols-2 lg:gap-12 lg:py-14">
        <figure>
          <div class="aspect-[16/10] overflow-hidden rounded-md border border-color-border bg-[#F4F1EB]">
            <img :src="project.image" :alt="`${project.name} illustrative interface concept`"
              class="h-full w-full object-cover" width="800" height="500">
          </div>
          <figcaption class="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-text-tertiary">
            Illustrative interface concept — not a product screenshot
          </figcaption>
        </figure>

        <div>
          <p class="mb-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
            {{ String(index + 1).padStart(2, '0') }} — {{ project.name }}
          </p>
          <h3 class="font-serif text-[32px] font-semibold leading-[1.12] tracking-[-0.025em]">{{ project.name }}</h3>
          <p class="mt-4 max-w-[580px] text-base leading-7 text-text-secondary">{{ project.description }}</p>
          <div class="mt-5 flex flex-wrap gap-2">
            <span v-for="technology in project.technologies" :key="technology.name"
              class="inline-flex items-center gap-2 rounded-sm border border-color-border px-3 py-1.5 font-mono text-xs text-text-secondary">
              <BrandIcon
                v-if="technology.icon"
                :icon="technology.icon"
                :style="{ color: `#${technology.icon.hex}` }"
              />
              <span>{{ technology.name }}</span>
            </span>
          </div>
          <ul class="mt-6 space-y-2 text-[0.95rem] text-text-secondary">
            <li v-for="feature in project.features" :key="feature" class="flex gap-3">
              <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"></span>
              <span>{{ feature }}</span>
            </li>
          </ul>
          <a :href="`#project-${index + 1}`" class="project-link mt-7 inline-flex items-center gap-2 border-b border-text-primary pb-1 text-sm font-semibold"
            :aria-label="`View ${project.name} project details`">
            View Project
            <span aria-hidden="true">→</span>
          </a>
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
  siVuedotjs
} from 'simple-icons'
import BrandIcon from '@/components/BrandIcon.vue'
import classroomCastPreview from '@/assets/illustrations/classroomcast-preview.svg'
import hrManagementPreview from '@/assets/illustrations/hr-management-preview.svg'
import jobPortalPreview from '@/assets/illustrations/job-portal-preview.svg'

const projects = [
  {
    name: 'ClassroomCast',
    image: classroomCastPreview,
    description: 'A real-time classroom platform for live communication, class management, and interactive learning.',
    technologies: [
      { name: 'NestJS', icon: siNestjs },
      { name: 'React', icon: siReact },
      { name: 'LiveKit', icon: siLivekit },
      { name: 'PostgreSQL', icon: siPostgresql },
      { name: 'Redis', icon: siRedis },
      { name: 'Docker', icon: siDocker }
    ],
    features: [
      'Real-time communication using LiveKit and WebRTC.',
      'Classroom and room management.',
      'Recording and session history.',
      'Backend API and authentication.',
      'Containerized deployment.'
    ]
  },
  {
    name: 'HR Management System',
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
    name: 'Job Portal',
    image: jobPortalPreview,
    description: 'A job matching platform connecting candidates and employers through job posting, applications, and recruitment workflows.',
    technologies: [
      { name: 'NestJS', icon: siNestjs },
      { name: 'Vue.js', icon: siVuedotjs },
      { name: 'PostgreSQL', icon: siPostgresql }
    ],
    features: [
      'Job posting and management.',
      'Candidate and employer management.',
      'Application workflow.',
      'Application status tracking.'
    ]
  }
]
</script>

<style scoped>
.project-link {
  transition: color 160ms ease, border-color 160ms ease;
}
.project-link:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
}
</style>
