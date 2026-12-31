<template>
  <section id="tech-stack" class="border-t border-color-border bg-soft-accent">
    <div class="mx-auto max-w-[1400px] px-5 py-16 md:px-8 lg:px-12 lg:py-20">
      <h2 class="font-serif text-[42px] font-semibold leading-[1.12] tracking-[-0.025em]">Technologies I’ve worked with</h2>
      <div class="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="group in techGroups" :key="group.name" class="border-t border-color-border pt-5">
          <h3 class="mb-4 text-sm font-semibold text-text-primary">{{ group.name }}</h3>
          <div class="flex flex-wrap gap-x-5 gap-y-3">
            <span v-for="technology in group.items" :key="technology.name" class="inline-flex items-center gap-2 text-sm text-text-secondary">
              <BrandIcon v-if="technology.icon" :icon="technology.icon" colored />
              <Braces v-else :size="16" :stroke-width="1.75" aria-hidden="true" />
              {{ technology.name }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import { Braces } from '@lucide/vue'
import { siCloudflare, siDigitalocean, siDocker, siGit, siGithubactions, siJavascript, siLinux, siLivekit, siMysql, siNestjs, siNextdotjs, siNginx, siNodedotjs, siPostgresql, siPrisma, siReact, siRedis, siSocketdotio, siSupabase, siTailwindcss, siTypescript, siTypeorm, siVuedotjs } from 'simple-icons'
import BrandIcon from '@/components/BrandIcon.vue'

const techGroups = [
  { name: 'Frontend', items: [{ name: 'React', icon: siReact }, { name: 'Next.js', icon: siNextdotjs }, { name: 'Vue 3', icon: siVuedotjs }, { name: 'TypeScript', icon: siTypescript }, { name: 'JavaScript', icon: siJavascript }, { name: 'Tailwind CSS', icon: siTailwindcss }] },
  { name: 'Backend', items: [{ name: 'Node.js', icon: siNodedotjs }, { name: 'NestJS', icon: siNestjs }, { name: 'REST APIs', icon: null }] },
  { name: 'Databases', items: [{ name: 'PostgreSQL', icon: siPostgresql }, { name: 'MySQL', icon: siMysql }, { name: 'Redis', icon: siRedis }] },
  { name: 'ORM & storage', items: [{ name: 'Prisma', icon: siPrisma }, { name: 'TypeORM', icon: siTypeorm }, { name: 'Supabase', icon: siSupabase }] },
  { name: 'Infrastructure & tools', items: [{ name: 'Docker Compose', icon: siDocker }, { name: 'Nginx', icon: siNginx }, { name: 'Linux', icon: siLinux }, { name: 'GitHub Actions', icon: siGithubactions }, { name: 'Cloudflare', icon: siCloudflare }, { name: 'DigitalOcean', icon: siDigitalocean }, { name: 'AWS', icon: null }, { name: 'Git', icon: siGit }] },
  { name: 'Real-time', items: [{ name: 'Socket.IO', icon: siSocketdotio }, { name: 'LiveKit', icon: siLivekit }] }
]
</script>
