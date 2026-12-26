<template>
  <div class="case-page">
    <header class="case-header"><div class="case-wrap"><RouterLink class="wordmark" to="/">Mengk<span>ong.</span></RouterLink><RouterLink class="back" :to="{ path: '/', hash: '#projects' }">← All projects</RouterLink></div></header>
    <main class="case-wrap">
      <div class="hero">
        <p class="eyebrow">Engineering case study</p>
        <h1>{{ project.name }}</h1><p class="subtitle">{{ project.subtitle }}</p>
        <dl class="facts"><div><dt>Project</dt><dd>{{ project.type }}</dd></div><div><dt>Role</dt><dd>{{ project.role }}</dd></div><div><dt>Period</dt><dd>{{ project.period }}</dd></div></dl>
      </div>
      <section class="case-section"><div><p class="section-number">Context</p><h2>Overview</h2></div><div class="body"><p class="lead">{{ project.overview }}</p><p class="context">{{ project.context }}</p></div></section>
      <section class="case-section"><div><p class="section-number">My work</p><h2>Contributions</h2></div><div class="body"><ul class="contributions"><li v-for="item in project.contributions" :key="item">{{ item }}</li></ul></div></section>
      <section class="case-section architecture-section"><div class="architecture-heading"><p class="section-number">System</p><h2>Architecture</h2></div><ProjectArchitecture :kind="project.slug" /></section>
      <section v-for="story in project.stories" :key="story.title" class="case-section"><div><p class="section-number">Engineering</p><h2>{{ story.title }}</h2></div><div class="body story"><p v-for="paragraph in story.paragraphs" :key="paragraph">{{ paragraph }}</p></div></section>
      <section class="case-section"><div><p class="section-number">Stack</p><h2>Technologies</h2></div><div class="body tech"><div v-for="group in project.technologies" :key="group.role"><h3>{{ group.role }}</h3><p class="technology-items"><span v-for="item in group.items.split(' · ')" :key="item"><BrandIcon v-if="icons[item]" :icon="icons[item]" colored />{{ item }}</span></p></div></div></section>
      <nav class="project-nav" aria-label="Project navigation">
        <RouterLink v-if="previous" :to="`/projects/${previous.slug}`"><small>← Previous project</small><strong>{{ previous.name }}</strong></RouterLink><span v-else></span>
        <RouterLink :to="{ path: '/', hash: '#projects' }" class="all-projects">All projects</RouterLink>
        <RouterLink v-if="next" :to="`/projects/${next.slug}`" class="next"><small>Next project →</small><strong>{{ next.name }}</strong></RouterLink><span v-else></span>
      </nav>
    </main>
    <footer class="case-footer"><div class="case-wrap">© 2026 Mengkong <RouterLink :to="{ path: '/', hash: '#contact' }">Get in touch ↗</RouterLink></div></footer>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { projects } from '@/data/projects'
import ProjectArchitecture from '@/components/projects/ProjectArchitecture.vue'
import BrandIcon from '@/components/BrandIcon.vue'
import { siReact, siNextdotjs, siVuedotjs, siNestjs, siPostgresql, siRedis, siPrisma, siSupabase, siTelegram, siDocker, siNginx, siGithubactions, siCloudflare, siLivekit } from 'simple-icons'
import type { SimpleIcon } from 'simple-icons'
const icons: Record<string, SimpleIcon | undefined> = { React: siReact, 'Next.js': siNextdotjs, 'Vue 3': siVuedotjs, NestJS: siNestjs, PostgreSQL: siPostgresql, Redis: siRedis, Prisma: siPrisma, Supabase: siSupabase, Telegram: siTelegram, Docker: siDocker, 'Docker Compose': siDocker, Nginx: siNginx, 'GitHub Actions': siGithubactions, Cloudflare: siCloudflare, LiveKit: siLivekit }
const route = useRoute()
const index = computed(() => projects.findIndex(item => item.slug === route.params.slug))
const project = computed(() => projects[index.value]!)
const previous = computed(() => projects[index.value - 1])
const next = computed(() => projects[index.value + 1])
</script>
<style src="@/assets/style/case-study.css"></style>
