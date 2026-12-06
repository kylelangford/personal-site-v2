<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterView, RouterLink } from 'vue-router'
import { services, servicePath, servicePagesPublished } from './data/services'

const year = new Date().getFullYear()
const scrolled = ref(false)

function handleScroll() {
  scrolled.value = window.scrollY > 100
}

onMounted(() => {
  document.documentElement.setAttribute('data-theme', 'dark')
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

// Primary navigation: homepage sections. Service pages are linked from the homepage
// Services section and the footer once `servicePagesPublished` is true.
const navItems = [
  { label: 'Services', href: '/#capabilities' },
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' }
]
</script>

<template>
  <a href="#main-content" class="skip-link">
    Skip to main content
  </a>

  <!-- HEADER -->
  <header class="bg-ink/95 backdrop-blur-sm border-b border-orange/10 sticky top-0 z-50">
    <div class="container py-4">
      <nav class="flex items-center justify-between" aria-label="Main navigation">
        <RouterLink
          to="/"
          class="header-logo text-offwhite hover:text-orange transition-colors"
          :class="{ 'is-scrolled': scrolled }"
        >
          <!-- P mark - always visible; animates in on load -->
          <svg
            class="logo-mark h-7 w-auto text-orange"
            viewBox="0 0 545 498"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M 95.5 2.5 H 434 C 508 2.5 553 41 534 116 C 529 136 520 169 507 202 C 482 267 431 300 362 300 H 185 L 121 487 H 1 L 118 162 H 235 L 214.5 217 H 341 C 372 217 397 200 406 170 L 413 148 C 426 110 405 90 379 90 H 58.5 Z"/>
          </svg>
          <!-- Name - wipes in on load, collapses into the mark on scroll -->
          <span class="logo-name-wrap">
            <span class="logo-name font-display text-lg">Precision Frontend</span>
          </span>
        </RouterLink>

        <div class="flex items-center gap-6">
          <ul class="hidden md:flex items-center gap-6 text-sm">
            <li v-for="item in navItems" :key="item.href">
              <a :href="item.href" class="text-slate hover:text-offwhite transition-colors">{{ item.label }}</a>
            </li>
          </ul>
          <a href="/#contact" class="btn-primary text-sm py-2 px-4">
            <span class="sm:hidden">Contact</span>
            <span class="hidden sm:inline">Discuss a project</span>
          </a>
        </div>
      </nav>
    </div>
  </header>

  <main id="main-content" role="main">
    <RouterView />
  </main>

  <!-- FOOTER -->
  <footer class="bg-ink border-t border-orange/10" role="contentinfo" aria-label="Site footer">
    <div class="container py-10 text-slate">
      <div class="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <p class="font-semibold text-offwhite">Precision Frontend</p>
          <p class="text-sm">Independent digital engineering practice · Boston, MA</p>
        </div>
        <div class="text-sm flex flex-wrap gap-x-6 gap-y-2">
          <a href="mailto:business@precisionfrontend.com" class="text-slate hover:text-offwhite transition-colors">
            business@precisionfrontend.com
          </a>
          <a href="https://kylelangford.com" target="_blank" rel="noopener" class="text-orange hover:underline">
            Founder portfolio<span class="sr-only"> (opens in a new tab)</span> →
          </a>
        </div>
      </div>
      <nav v-if="servicePagesPublished" class="mt-8" aria-label="Services">
        <p class="platform-label mb-3">Services</p>
        <ul class="footer-services text-sm">
          <li v-for="s in services" :key="s.slug">
            <RouterLink :to="servicePath(s.slug)" class="text-slate hover:text-offwhite transition-colors">{{ s.shortTitle }}</RouterLink>
          </li>
        </ul>
      </nav>
      <div class="mt-6 pt-6 border-t border-orange/10 text-sm text-center">
        <p>&copy; {{ year }} Precision Frontend. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>
