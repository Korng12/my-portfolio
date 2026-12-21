<template>
  <header class="sticky top-0 z-50 border-b border-color-border/90 bg-background/95 backdrop-blur-md">
    <nav class="relative z-10 mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-5 md:px-8 lg:px-12" aria-label="Primary navigation">
      <BrandWordmark @click="closeMenu" />

      <div class="hidden items-center gap-8 lg:flex">
        <a v-for="item in navItems" :key="item.id" :href="`#${item.id}`"
          class="nav-link relative py-2 text-[0.95rem] font-medium text-text-secondary transition-colors hover:text-text-primary"
          :class="{ 'nav-link-active text-text-primary': activeSection === item.id }">
          {{ item.label }}
        </a>
        <button type="button" class="rounded-md border border-text-primary px-5 py-2.5 text-[0.85rem] font-semibold transition-colors hover:bg-text-primary hover:text-white"
          title="CV file is not available yet" @click="downloadCv">Download CV</button>
      </div>

      <button type="button" class="flex h-10 w-10 items-center justify-center lg:hidden" :aria-expanded="menuOpen"
        aria-label="Toggle navigation" aria-controls="mobile-navigation" @click="menuOpen = !menuOpen">
        <X v-if="menuOpen" :size="22" :stroke-width="1.75" aria-hidden="true" />
        <Menu v-else :size="22" :stroke-width="1.75" aria-hidden="true" />
      </button>
    </nav>

    <div v-if="menuOpen" id="mobile-navigation" class="border-t border-color-border bg-background px-5 py-5 lg:hidden">
      <div class="mx-auto flex max-w-[1400px] flex-col">
        <a v-for="item in navItems" :key="item.id" :href="`#${item.id}`" class="border-b border-color-border py-3.5 text-base"
          @click="closeMenu">{{ item.label }}</a>
        <button type="button" class="mt-5 rounded-md bg-text-primary px-5 py-3 text-sm font-semibold text-white" @click="downloadCv">
          Download CV
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Menu, X } from '@lucide/vue'
import BrandWordmark from '@/components/BrandWordmark.vue'

const menuOpen = ref(false)
const activeSection = ref('home')
const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
]

let observer: IntersectionObserver | undefined

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
    if (visible) activeSection.value = visible.target.id
  }, { rootMargin: '-20% 0px -55%', threshold: [0.1, 0.25, 0.5] })

  navItems.forEach(({ id }) => {
    const section = document.getElementById(id)
    if (section) observer?.observe(section)
  })
})

onBeforeUnmount(() => observer?.disconnect())

function closeMenu() {
  menuOpen.value = false
}

function downloadCv() {
  closeMenu()
  window.alert('The CV download will be available when a CV file is added.')
}
</script>

<style scoped>
.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 100%;
  bottom: 0;
  height: 2px;
  background: var(--color-primary);
  transition: right 200ms ease;
}
.nav-link:hover::after,
.nav-link-active::after {
  right: 0;
}
</style>