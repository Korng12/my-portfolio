<template>
  <section id="home" class="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-20 lg:px-12 lg:py-24">
    <div class="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
      <div class="max-w-[760px]">
        <AvailabilityBadge class="mb-6" />
        <p class="mb-6 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-text-secondary">Backend &amp; Infrastructure Engineer</p>
        <h1 class="font-serif text-[3.25rem] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-[4.25rem] xl:text-[5rem]">
          Building reliable systems in the real world.
        </h1>
        <p class="mt-7 max-w-[610px] text-lg leading-8 text-text-secondary">
          I design, build, and operate web applications with a focus on backend architecture, infrastructure, and real-world reliability.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#projects" class="rounded-[4px] bg-accent px-6 py-3.5 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-hover">View Projects</a>
          <a :href="cvUrl" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-[4px] border border-color-border px-6 py-3.5 text-sm font-semibold transition-colors hover:border-text-primary">
            <FileText :size="16" :stroke-width="1.75" aria-hidden="true" />
            View CV
          </a>
          <a href="https://github.com/Korng12" target="_blank" rel="noreferrer"
            class="inline-flex items-center gap-2 rounded-[4px] border border-color-border px-6 py-3.5 text-sm font-semibold transition-colors hover:border-text-primary">
            <BrandIcon :icon="siGithub" />
            GitHub
          </a>
        </div>
      </div>

      <ArchitectureDiagram />
    </div>
  </section>
</template>

<script setup lang="ts">
import { FileText } from '@lucide/vue'
import { siGithub } from 'simple-icons'
import ArchitectureDiagram from '@/components/ArchitectureDiagram.vue'
import AvailabilityBadge from '@/components/AvailabilityBadge.vue'
import BrandIcon from '@/components/BrandIcon.vue'

const cvUrl = `${import.meta.env.BASE_URL}CHANTHA_Mengkong_CV.pdf`
</script>
