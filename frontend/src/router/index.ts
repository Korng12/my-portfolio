import { createRouter, createWebHistory } from 'vue-router'
import { projects } from '@/data/projects'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
    { path: '/projects/:slug', name: 'project', component: () => import('@/views/ProjectDetailView.vue'), beforeEnter: to => projects.some(project => project.slug === to.params.slug) ? true : { name: 'not-found', params: { pathMatch: to.path.slice(1).split('/') }, replace: true } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue') }
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 76, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }
    return { top: 0 }
  }
})

router.afterEach(to => {
  const project = projects.find(item => item.slug === to.params.slug)
  const title = project ? `${project.name} — Engineering Case Study | Mengkong` : to.name === 'not-found' ? 'Page not found | Mengkong' : 'Mengkong Chantha — Full-Stack Developer'
  const description = project ? project.subtitle : to.name === 'not-found' ? 'The requested page could not be found.' : 'Full-stack development, infrastructure, and selected projects by Mengkong.'
  document.title = title
  document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
})
export default router
