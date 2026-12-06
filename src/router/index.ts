import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { serviceBySlug } from '../data/services'
import { projectBySlug } from '../data/work'

// Retired service URLs. Mirrored as permanent redirects in vercel.json for crawlers;
// these cover in-app navigation and stale client-side links.
const legacyServiceRedirects: Record<string, string> = {
  'legacy-cms': '/services/cms-modernization',
  'redesign': '/services/cms-modernization',
  'scaling': '/services/cms-modernization',
  'tech-migration': '/services/cms-modernization',
  'accessibility': '/services/accessibility-performance',
  'performance': '/services/accessibility-performance',
  'broken-links': '/',
  'local-seo': '/',
  'conversion': '/',
  'competitive-analysis': '/'
}

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  ...Object.entries(legacyServiceRedirects).map(([slug, to]) => ({
    path: `/services/${slug}`,
    redirect: to
  })),
  {
    path: '/services/:slug',
    name: 'service',
    component: () => import('../views/ServiceView.vue'),
    beforeEnter: (to: { params: { slug?: string | string[] } }) =>
      serviceBySlug(String(to.params.slug)) ? true : { path: '/', hash: '#capabilities' }
  },
  {
    path: '/work/:slug',
    name: 'work',
    component: () => import('../views/WorkView.vue'),
    beforeEnter: (to: { params: { slug?: string | string[] } }) =>
      projectBySlug(String(to.params.slug)) ? true : { path: '/', hash: '#work' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  }
})

export default router
