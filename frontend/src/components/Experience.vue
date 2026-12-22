<template>
  <section id="experience" class="border-t border-color-border bg-surface">
    <div class="mx-auto max-w-[1400px] px-5 py-20 md:px-8 lg:px-12 lg:py-24">
      <div class="mb-10">
        <h2 class="font-serif text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] md:text-[46px]">Experience</h2>
      </div>

      <article class="relative grid gap-8 border-t border-color-border pt-8 pl-8 lg:grid-cols-[0.9fr_1.25fr_auto] lg:gap-10">
        <span class="absolute bottom-0 left-[7px] top-10 w-0.5 bg-accent" aria-hidden="true"></span>
        <span class="absolute left-0 top-8 h-4 w-4 rounded-full border-[3px] border-accent bg-surface" aria-hidden="true"></span>

        <div>
          <div class="flex items-start gap-4">
            <div class="grid h-14 w-14 shrink-0 place-items-center rounded-md border border-color-border bg-background text-accent" aria-hidden="true">
              <Store :size="24" :stroke-width="1.6" />
            </div>
            <div>
              <h3 class="font-serif text-[30px] font-semibold leading-[1.12] tracking-[-0.025em]">Full-Stack Developer Intern</h3>
              <p class="mt-2 text-lg font-medium text-accent">Ancle Hai</p>
              <p class="mt-1 text-sm text-text-secondary">HR Management System — Recruitment Platform</p>
            </div>
          </div>
          <div class="mt-6 flex flex-wrap gap-2">
            <span v-for="technology in technologies" :key="technology.name"
              class="inline-flex items-center gap-2 rounded-sm border border-color-border bg-background px-3 py-1.5 font-mono text-[11px] text-text-secondary">
              <BrandIcon v-if="technology.icon" :icon="technology.icon" />
              <ShieldCheck v-else-if="technology.name === 'RBAC'" :size="16" :stroke-width="1.75" aria-hidden="true" />
              <FileSpreadsheet v-else-if="technology.name === 'Excel reporting'" :size="16" :stroke-width="1.75" aria-hidden="true" />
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
        <p class="text-sm text-text-secondary lg:text-right">July 2026 – October 2026</p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { FileSpreadsheet, ShieldCheck, Store, Workflow } from '@lucide/vue'
import { siDocker, siGithubactions, siNestjs, siPostgresql, siPrisma, siSupabase, siTelegram } from 'simple-icons'
import BrandIcon from '@/components/BrandIcon.vue'

const responsibilities = [
  'Integrated a Telegram Bot and Mini App so candidates could browse vacancies, apply, and upload CVs.',
  'Developed recruitment workflows for candidate tracking, interviews, evaluations, and hiring decisions, with role-based permissions and workflow validation.',
  'Built NestJS APIs with Prisma and PostgreSQL, Supabase CV storage, and Excel reporting for the HR dashboard.',
  'Supported staging and production deployment on a Linux VPS using Docker, GitHub Actions, Nginx, and Cloudflare.'
]
const technologies = [
  { name: 'NestJS', icon: siNestjs },
  { name: 'PostgreSQL', icon: siPostgresql },
  { name: 'Prisma', icon: siPrisma },
  { name: 'Supabase', icon: siSupabase },
  { name: 'Telegram', icon: siTelegram },
  { name: 'RBAC', icon: null },
  { name: 'Docker', icon: siDocker },
  { name: 'Excel reporting', icon: null },
  { name: 'GitHub Actions', icon: siGithubactions }
]
</script>
