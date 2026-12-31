<template>
  <section id="experience" class="border-t border-color-border bg-surface">
    <div class="mx-auto max-w-[1400px] px-5 py-16 md:px-8 lg:px-12 lg:py-20">
      <h2 class="mb-10 font-serif text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] md:text-[46px]">Experience</h2>
      <article class="relative border-t border-color-border pl-8 pt-8 sm:pl-10">
        <span class="absolute bottom-0 left-[7px] top-10 w-0.5 bg-accent" aria-hidden="true"></span>
        <span class="absolute left-0 top-8 h-4 w-4 rounded-full border-[3px] border-accent bg-surface" aria-hidden="true"></span>
        <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <div>
            <h3 class="font-serif text-[30px] font-semibold leading-[1.12] tracking-[-0.025em]">Full-Stack Developer Intern</h3>
            <p class="mt-2 text-lg font-medium text-text-primary">Ancle Hai</p>
            <p class="mt-1 text-sm text-text-secondary">HR Management System · Recruitment Platform</p>
          </div>
          <p class="shrink-0 text-sm text-text-secondary sm:pt-2">July 2026 – October 2026</p>
        </div>
        <ul class="mt-6 max-w-[900px] space-y-2 text-base leading-7 text-text-secondary">
          <li v-for="item in responsibilities" :key="item" class="flex gap-3">
            <span class="mt-3 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true"></span><span>{{ item }}</span>
          </li>
        </ul>
        <div class="mt-6 flex flex-wrap gap-x-5 gap-y-2">
          <span v-for="technology in technologies" :key="technology.name" class="inline-flex items-center gap-2 text-sm text-text-secondary">
            <BrandIcon :icon="technology.icon" colored />{{ technology.name }}
          </span>
        </div>
      </article>
    </div>
  </section>
</template>
<script setup lang="ts">
import { siDocker, siNestjs, siPostgresql } from 'simple-icons'
import BrandIcon from '@/components/BrandIcon.vue'

const responsibilities = [
  'Integrated a Telegram Bot and Mini App for vacancies, applications, and CV uploads.',
  'Developed candidate tracking, interview, evaluation, and hiring workflows with role-based permissions.',
  'Built NestJS APIs with Prisma and PostgreSQL, integrated Supabase CV storage, and implemented Excel reporting.',
  'Supported staging and production on a Linux VPS using Docker, GitHub Actions, Nginx, and Cloudflare.'
]
const technologies = [
  { name: 'NestJS', icon: siNestjs },
  { name: 'PostgreSQL', icon: siPostgresql },
  { name: 'Docker', icon: siDocker }
]
</script>
