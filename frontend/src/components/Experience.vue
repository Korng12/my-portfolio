<template>
  <section id="experience" class="border-y border-color-border bg-surface">
    <div class="mx-auto max-w-[1400px] px-5 py-20 md:px-8 lg:px-12 lg:py-24">
      <div class="mb-10">
        <p class="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">Experience</p>
        <h2 class="mt-3 font-serif text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] md:text-[46px]">Where I've worked</h2>
      </div>

      <article class="grid gap-8 border-t border-color-border pt-8 lg:grid-cols-[0.9fr_1.25fr_auto] lg:gap-10">
        <div>
          <div class="flex items-start gap-4">
            <div class="grid h-14 w-14 shrink-0 place-items-center rounded-md border border-color-border bg-background text-accent" aria-hidden="true">
              <Store :size="24" :stroke-width="1.6" />
            </div>
            <div>
              <h3 class="font-serif text-[30px] font-semibold leading-[1.12] tracking-[-0.025em]">Full-Stack Developer Intern</h3>
              <p class="mt-2 text-lg font-medium text-accent">Ancle Hai (Restaurant)</p>
            </div>
          </div>
          <div class="mt-6 flex flex-wrap gap-2">
            <span v-for="technology in technologies" :key="technology.name"
              class="inline-flex items-center gap-2 rounded-sm border border-color-border bg-background px-3 py-1.5 font-mono text-[11px] text-text-secondary">
              <BrandIcon v-if="technology.icon" :icon="technology.icon" :style="{ color: `#${technology.icon.hex}` }" />
              <ShieldCheck v-else-if="technology.name === 'RBAC'" :size="16" :stroke-width="1.75" aria-hidden="true" />
              <FileSpreadsheet v-else-if="technology.name === 'ExcelJS'" :size="16" :stroke-width="1.75" aria-hidden="true" />
              <Workflow v-else :size="16" :stroke-width="1.75" aria-hidden="true" />
              {{ technology.name }}
            </span>
          </div>
        </div>
        <ul class="space-y-3 text-base leading-7 text-text-secondary">
          <li v-for="item in responsibilities" :key="item" class="flex gap-3">
            <span class="mt-3 h-1 w-1 shrink-0 rounded-full bg-accent"></span>
            <span>{{ item }}</span>
          </li>
        </ul>
        <p class="font-mono text-xs uppercase tracking-[0.12em] text-text-secondary lg:text-right">July 2026 – October 2026</p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { FileSpreadsheet, ShieldCheck, Store, Workflow } from '@lucide/vue'
import { siDigitalocean, siDocker, siGithubactions, siNestjs, siPostgresql } from 'simple-icons'
import BrandIcon from '@/components/BrandIcon.vue'

const responsibilities = [
  'Developed recruitment functionality for the HR Management System.',
  'Implemented candidate management and interview scheduling.',
  'Worked on role-based access control and API security.',
  'Implemented recruitment analytics and Excel export.',
  'Used DigitalOcean Droplets for infrastructure and GitHub Actions to automate CI/CD workflows.'
]
const technologies = [
  { name: 'NestJS', icon: siNestjs },
  { name: 'PostgreSQL', icon: siPostgresql },
  { name: 'RBAC', icon: null },
  { name: 'Docker', icon: siDocker },
  { name: 'ExcelJS', icon: null },
  { name: 'DigitalOcean Droplet', icon: siDigitalocean },
  { name: 'GitHub Actions', icon: siGithubactions }
]
</script>
