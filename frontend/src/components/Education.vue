<template>
  <section id="education" class="border-t border-color-border bg-surface">
    <div class="mx-auto max-w-[1400px] px-5 py-16 md:px-8 lg:px-12 lg:py-20">
      <div class="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 class="font-serif text-[42px] font-semibold leading-[1.12] tracking-[-0.025em]">Education</h2>
          <p class="mt-4 text-base text-text-secondary">2022–2027 (expected)</p>
        </div>

        <div class="flex flex-col gap-4 sm:flex-row sm:gap-5">
          <div class="flex shrink-0 gap-2">
            <img
              :src="itcLogo"
              alt="Institute of Technology of Cambodia logo"
              class="h-14 w-14 rounded-full border border-color-border bg-white object-contain p-1.5 sm:h-16 sm:w-16"
              width="64"
              height="64"
            >
            <img
              :src="departmentLogo"
              alt="Department of Information and Communication Engineering logo"
              class="h-14 w-14 rounded-full border border-color-border bg-white object-contain p-1.5 sm:h-16 sm:w-16"
              width="64"
              height="64"
            >
          </div>
          <div>
            <h3 class="font-serif text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] md:text-[32px]">
              Institute of Technology of Cambodia (ITC)
            </h3>
            <p class="mt-4 text-lg text-text-primary">Department of Information and Communication Engineering</p>
            <p class="mt-2 text-base text-text-secondary">Fifth-year student</p>
            <p class="mt-2 text-base text-text-secondary">Expected final defense · July 2027</p>
          </div>
        </div>
      </div>

      <div class="mt-12 border-t border-color-border pt-8">
        <h3 class="font-serif text-2xl font-semibold">Languages</h3>
        <div class="mt-5 grid gap-6 sm:grid-cols-2">
          <div class="flex items-baseline justify-between border-b border-color-border pb-3">
            <span class="font-serif text-xl font-semibold">Khmer</span>
            <span class="text-sm text-text-secondary">Native</span>
          </div>
          <div class="flex items-baseline justify-between border-b border-color-border pb-3">
            <span class="font-serif text-xl font-semibold">English</span>
            <span class="text-sm text-text-secondary">Fluent</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import departmentLogo from '@/assets/images/gic-department-logo.png'
import itcLogo from '@/assets/images/itc-logo.png'
</script>
