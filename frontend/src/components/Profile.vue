<template>
  <section id="home" class="mx-auto max-w-[1400px] px-5 py-12 md:px-8 md:py-14 lg:px-12 lg:py-16">
    <div class="grid items-center gap-9 lg:grid-cols-[0.96fr_1.04fr] lg:gap-12">
      <div class="max-w-[680px]">
        <p class="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">Backend &amp; Infrastructure Engineer</p>
        <h1 class="font-serif text-[3.25rem] font-semibold leading-[1.08] tracking-[-0.04em] sm:text-[4rem] lg:text-[4.75rem]">
          Hi, I'm <span class="text-accent">Mengkong.</span>
        </h1>
        <p class="mt-6 max-w-[610px] text-lg leading-8 text-text-secondary">
          I design, build, and operate web applications with a focus on backend architecture, infrastructure, and real-world reliability.
        </p>
        <div class="mt-7 flex flex-wrap gap-3">
          <a href="#projects" class="rounded-[7px] bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#B94B20]">View Projects</a>
          <a href="https://github.com/Korng12" target="_blank" rel="noreferrer"
            class="inline-flex items-center gap-2 rounded-[7px] border border-color-border px-6 py-3.5 text-sm font-semibold transition-colors hover:border-text-primary">
            <BrandIcon :icon="siGithub" />
            GitHub
          </a>
        </div>
      </div>

      <figure class="relative mx-auto w-full max-w-[660px] lg:mx-0 lg:ml-auto">
        <div class="overflow-hidden rounded-md border border-color-border bg-white">
          <img src="@/assets/illustrations/pixel-workspace.svg" alt="Pixel-art developer workspace with a computer displaying code, books, and a small plant"
            class="aspect-[16/10] w-full object-cover" width="800" height="500">
        </div>
        <figcaption class="mt-3 flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.12em] text-text-secondary">
          <span>Developer workspace</span>
          <span>Engineering</span>
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<script setup lang="ts">
import { siGithub } from 'simple-icons'
import BrandIcon from '@/components/BrandIcon.vue'
</script>