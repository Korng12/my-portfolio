<template>
  <section id="tech-stack" class="border-t border-color-border bg-background">
    <div class="mx-auto max-w-[1400px] px-5 py-16 md:px-8 lg:px-12 lg:py-20">
      <div class="mb-9">
        <p class="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">Technical Toolkit</p>
        <h2 class="mt-3 font-serif text-[42px] font-semibold leading-[1.12] tracking-[-0.025em]">Tech Stack</h2>
      </div>

      <div class="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="group in techGroups" :key="group.name" class="border-t border-color-border pt-5">
          <h3 class="mb-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-text-secondary">{{ group.name }}</h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="technology in group.items"
              :key="technology.name"
              class="inline-flex items-center gap-2 rounded-sm border border-color-border bg-surface px-3 py-2 text-sm text-text-secondary"
              :aria-label="technology.name"
            >
              <BrandIcon
                v-if="technology.icon"
                :icon="technology.icon"
                :style="{ color: `#${technology.icon.hex}` }"
              />
              <CloudCog v-else :size="16" :stroke-width="1.75" class="shrink-0 text-text-secondary" aria-hidden="true" />
              <span>{{ technology.name }}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CloudCog } from '@lucide/vue'
import {
  siCloudflare,
  siDigitalocean,
  siDocker,
  siGit,
  siGithubactions,
  siLinux,
  siMysql,
  siNestjs,
  siNodedotjs,
  siNginx,
  siPostgresql,
  siRedis,
  siSupabase,
  siTypescript
} from 'simple-icons'
import BrandIcon from '@/components/BrandIcon.vue'

const techGroups = [
  { name: 'Backend', items: [{ name: 'NestJS', icon: siNestjs }, { name: 'Node.js', icon: siNodedotjs }, { name: 'TypeScript', icon: siTypescript }] },
  { name: 'Database', items: [{ name: 'PostgreSQL', icon: siPostgresql }, { name: 'MySQL', icon: siMysql }, { name: 'Redis', icon: siRedis }, { name: 'Supabase', icon: siSupabase }] },
  { name: 'Infrastructure', items: [{ name: 'Docker', icon: siDocker }, { name: 'Nginx', icon: siNginx }, { name: 'Linux', icon: siLinux }, { name: 'DigitalOcean', icon: siDigitalocean }, { name: 'AWS', icon: null }, { name: 'Cloudflare', icon: siCloudflare }] },
  { name: 'Tools', items: [{ name: 'Git', icon: siGit }, { name: 'GitHub Actions', icon: siGithubactions }] }
]
</script>
