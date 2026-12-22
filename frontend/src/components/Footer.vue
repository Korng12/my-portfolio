<template>
  <footer id="contact" class="border-t border-color-border bg-soft-accent text-text-primary">
    <div class="mx-auto max-w-[1400px] px-5 py-14 md:px-8 lg:px-12">
      <div class="grid gap-10 md:grid-cols-2 md:items-end">
        <div>
          <BrandWordmark />
          <p class="mt-2 text-sm text-text-secondary">Backend &amp; Infrastructure Engineer</p>
          <AvailabilityBadge class="mt-5" />
          <p class="mt-3 max-w-[420px] text-sm leading-6 text-text-secondary">
            Available for backend and infrastructure roles. The fastest way to reach me is
            <a href="mailto:chanthamengkong@gmail.com" class="font-medium text-text-primary underline underline-offset-4 hover:text-accent-hover">email</a>.
          </p>
        </div>
        <nav class="flex flex-wrap gap-x-7 gap-y-3 md:justify-end" aria-label="Social links">
          <a href="https://github.com/Korng12" target="_blank" rel="noreferrer" aria-label="GitHub profile"
            class="inline-flex items-center gap-2 text-sm transition-colors hover:text-accent">
            <BrandIcon :icon="siGithub" />
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/meng-kong-chan-tha-5aa68436b/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"
            class="inline-flex items-center gap-2 text-sm transition-colors hover:text-accent">
            <BriefcaseBusiness :size="16" :stroke-width="1.75" aria-hidden="true" />
            LinkedIn
            <ExternalLink :size="13" :stroke-width="1.75" aria-hidden="true" />
          </a>
          <a href="mailto:chanthamengkong@gmail.com" aria-label="Email Mengkong"
            class="inline-flex items-center gap-2 text-sm transition-colors hover:text-accent">
            <Mail :size="16" :stroke-width="1.75" aria-hidden="true" />
            Email
          </a>
        </nav>
      </div>
      <div class="mt-10 border-t border-color-border pt-6 font-mono text-[11px] text-text-secondary">
        © 2026 Mengkong. All rights reserved.
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { BriefcaseBusiness, ExternalLink, Mail } from '@lucide/vue'
import { siGithub } from 'simple-icons'
import AvailabilityBadge from '@/components/AvailabilityBadge.vue'
import BrandIcon from '@/components/BrandIcon.vue'
import BrandWordmark from '@/components/BrandWordmark.vue'
</script>
