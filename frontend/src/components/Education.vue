<template>
  <section id="education" class="border-t border-color-border bg-surface">
    <div class="mx-auto max-w-[1400px] px-5 py-16 md:px-8 lg:px-12 lg:py-20">
      <h2 class="font-serif text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] md:text-[46px]">Education</h2>
      <div class="mt-8 flex items-start gap-5 border-t border-color-border pt-8 sm:gap-6">
        <img :src="itcLogo" alt="Institute of Technology of Cambodia logo" class="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16" width="64" height="64">
        <div class="min-w-0 flex-1">
          <div class="flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-6">
            <div>
              <h3 class="font-serif text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] md:text-[32px]">Institute of Technology of Cambodia (ITC)</h3>
              <p class="mt-2 text-base text-text-primary">Department of Information and Communication Engineering</p>
            </div>
            <p class="shrink-0 text-sm text-text-secondary md:pt-2">2022–2027 (expected)</p>
          </div>
          <p class="mt-4 text-base text-text-secondary">Fifth-year student</p>
          <p class="mt-1 text-base text-text-secondary">Expected final defense · July 2027</p>
        </div>
      </div>
      <div class="mt-10 border-t border-color-border pt-7">
        <h3 class="font-serif text-2xl font-semibold">Languages</h3>
        <div class="mt-5 grid gap-6 sm:grid-cols-2">
          <div class="flex items-baseline justify-between border-b border-color-border pb-3"><span class="font-serif text-xl font-semibold">Khmer</span><span class="text-sm text-text-secondary">Native</span></div>
          <div class="flex items-baseline justify-between border-b border-color-border pb-3"><span class="font-serif text-xl font-semibold">English</span><span class="text-sm text-text-secondary">Intermediate</span></div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import itcLogo from '@/assets/images/itc-logo.png'
</script>
