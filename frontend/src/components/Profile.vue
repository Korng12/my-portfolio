<template>
  <section id="home" class="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-20 lg:px-12 lg:py-24">
    <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-12">
      <div class="max-w-[760px]">
        <AvailabilityBadge class="mb-6" />
        
        <h1 class="font-serif text-[3.25rem] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-[4.25rem] xl:text-[5rem]">
          Mengkong Chantha
        </h1>
        <p class="mt-5 font-serif text-2xl font-semibold text-text-primary">Full-Stack Developer</p>
        <p class="mt-1 text-base text-text-secondary">Interested in backend systems, software architecture, and infrastructure.</p>
        <p class="mt-6 max-w-[560px] text-lg leading-8 text-text-secondary">
          I build web applications and the systems behind them, from frontend interfaces and backend APIs to databases and deployment.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#projects" class="rounded-[4px] bg-accent px-6 py-3.5 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-hover">View Projects</a>
          <a :href="cvUrl" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-[4px] border border-color-border px-6 py-3.5 text-sm font-semibold transition-colors hover:border-text-primary">
            <FileText :size="16" :stroke-width="1.75" aria-hidden="true" />
            View CV
          </a>
          <a :href="cvUrl" download="CHANTHA_Mengkong_CV.pdf"
            class="inline-flex items-center gap-2 rounded-[4px] border border-color-border px-6 py-3.5 text-sm font-semibold transition-colors hover:border-text-primary">
            <Download :size="16" :stroke-width="1.75" aria-hidden="true" />
            Download CV
          </a>
        </div>
        <div class="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-text-secondary">
          <a href="https://github.com/Korng12" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-2 transition-colors hover:text-text-primary">
            <BrandIcon :icon="siGithub" /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/chantha-mengkong/" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-2 transition-colors hover:text-text-primary">
            <BriefcaseBusiness :size="16" :stroke-width="1.75" aria-hidden="true" /> LinkedIn
          </a>
        </div>
      </div>

      <ArchitectureDiagram />
    </div>
  </section>
</template>

<script setup lang="ts">
import { BriefcaseBusiness, Download, FileText } from '@lucide/vue'
import { siGithub } from 'simple-icons'
import ArchitectureDiagram from '@/components/ArchitectureDiagram.vue'
import AvailabilityBadge from '@/components/AvailabilityBadge.vue'
import BrandIcon from '@/components/BrandIcon.vue'

const cvUrl = `${import.meta.env.BASE_URL}CHANTHA_Mengkong_CV.pdf`
</script>
