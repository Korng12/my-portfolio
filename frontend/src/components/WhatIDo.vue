<template>
  <section class="mx-auto max-w-[1400px] px-5 py-20 md:px-8 lg:px-12 lg:py-24">
    <div class="grid gap-6 border-b border-color-border pb-9 lg:grid-cols-[0.7fr_1.3fr]">
      <div>
        <p class="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">Capabilities</p>
        <h2 class="mt-3 font-serif text-[42px] font-semibold leading-[1.12] tracking-[-0.025em]">What I Do</h2>
      </div>
      <p class="max-w-[700px] text-lg leading-8 text-text-secondary">
        Build and deliver <span class="font-serif italic text-accent">reliable</span> software systems, from backend services to infrastructure and operations.
      </p>
    </div>

    <div class="grid md:grid-cols-2 lg:grid-cols-4">
      <article v-for="capability in capabilities" :key="capability.title"
        class="border-b border-color-border py-7 md:px-6 md:first:pl-0 lg:border-b-0 lg:border-r lg:px-7 lg:first:pl-0 lg:last:border-r-0">
        <component :is="capability.icon" class="mb-5 h-8 w-8 text-accent" :stroke-width="1.5" aria-hidden="true" />
        <h3 class="font-serif text-[22px] leading-[1.2]">{{ capability.title }}</h3>
        <p class="mt-3 text-base leading-7 text-text-secondary">{{ capability.description }}</p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Database, Network, Server, Workflow } from '@lucide/vue'

const capabilities = [
  { title: 'Backend Development', description: 'Designing scalable and secure APIs and services.', icon: Server },
  { title: 'Infrastructure & DevOps', description: 'Containerization, deployment, and service operations.', icon: Workflow },
  { title: 'Database Engineering', description: 'Data modeling, optimization, and reliability.', icon: Database },
  { title: 'System Design', description: 'Designing and maintaining reliable, maintainable systems.', icon: Network }
]
</script>
