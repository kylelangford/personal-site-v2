<script setup>
import { onMounted, onUnmounted, ref, reactive, computed } from 'vue'
import Icon from '../components/Icon.vue'

let observer = null
const scrollY = ref(0)
const activeSection = ref('intro')

// Intro animation state
const introComplete = ref(false)

// Process cards active state (mobile)
const activeProcessIndex = ref(0)
const processCardsRef = ref(null)
let processObserver = null

// Sections for navigation
const sections = [
  { id: 'intro', label: 'Top' },
  { id: 'capabilities', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'approach', label: 'Approach' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' }
]

// Portfolio screenshots are hidden until stronger images are ready; flip to true to restore
const showWorkImages = false

// Selected Work backdrop: three lighting steps (headlights warm up, full flash, tail
// lights). The step follows whichever card crosses mid-viewport; the last two
// projects share the closing step.
// Opacity is per step because the stills range from near-black to full headlight flash.
const workBackdrops = [
  { src: '/images/work/bg/step-1.webp', opacity: 0.75 },
  { src: '/images/work/bg/step-2.webp', opacity: 0.5 },
  { src: '/images/work/bg/step-3.webp', opacity: 0.7 }
]
const workStepForCard = [0, 1, 2, 2]
const activeWorkStep = ref(0)
const workListRef = ref(null)
let workStepObserver = null

// Computed intro opacity based on scroll
const introOpacity = computed(() => {
  const fadeStart = 0
  const fadeEnd = 150
  if (scrollY.value <= fadeStart) return 1
  if (scrollY.value >= fadeEnd) return 0
  return 1 - (scrollY.value - fadeStart) / (fadeEnd - fadeStart)
})

// Once the intro has faded out, take it out of the click/tab order so the
// invisible fixed layer can't intercept pointer events or keyboard focus
const introHidden = computed(() => introOpacity.value < 0.05)

const introTranslateY = computed(() => {
  const moveStart = 0
  const moveEnd = 200
  if (scrollY.value <= moveStart) return 0
  if (scrollY.value >= moveEnd) return -100
  return -100 * (scrollY.value - moveStart) / (moveEnd - moveStart)
})

// Hero background video: paused for reduced-motion users (poster frame shows instead)
const heroVideoRef = ref(null)

// Gauge nav: needle position 0..1 along the section ticks
const gaugeProgress = ref(0)
const gaugeReadout = computed(() => String(Math.round(gaugeProgress.value * 100)).padStart(3, '0'))

// Spec readouts count up once when they scroll into view
let countObserver = null
let countPrimeObserver = null

function formatStat(value, decimals = 0) {
  return value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}

function runCountUp(el) {
  const to = parseFloat(el.dataset.to)
  const from = parseFloat(el.dataset.from || 0)
  const decimals = parseInt(el.dataset.decimals || 0)
  const duration = 1400
  const start = performance.now()
  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration)
    const eased = 1 - Math.pow(1 - t, 3)
    el.textContent = formatStat(from + (to - from) * eased, decimals)
    if (t < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

function updateGauge(sectionElements) {
  const n = sectionElements.length
  if (n < 2) return
  const mid = window.scrollY + window.innerHeight / 2
  // The intro is a fixed layer. Pin its "top" to where the mid-viewport line sits at
  // scroll 0, so the needle rests on the first tick at the top of the page.
  const tops = sectionElements.map((el, i) => (i === 0 ? window.innerHeight / 2 : el.getBoundingClientRect().top + window.scrollY))
  let idx = 0
  for (let i = 0; i < n; i++) if (mid >= tops[i]) idx = i
  if (idx >= n - 1) {
    gaugeProgress.value = 1
    return
  }
  const frac = Math.min(1, Math.max(0, (mid - tops[idx]) / (tops[idx + 1] - tops[idx])))
  gaugeProgress.value = (idx + frac) / (n - 1)
}

// Scroll handler
function handleScroll() {
  scrollY.value = window.scrollY

  // Update active section
  const sectionElements = sections.map(s => document.getElementById(s.id)).filter(Boolean)
  for (let i = sectionElements.length - 1; i >= 0; i--) {
    const rect = sectionElements[i].getBoundingClientRect()
    if (rect.top <= window.innerHeight / 2) {
      activeSection.value = sections[i].id
      break
    }
  }

  updateGauge(sectionElements)

  if (scrollY.value > 200) {
    document.body.classList.add('scrolled-past-intro')
  } else {
    document.body.classList.remove('scrolled-past-intro')
  }
}

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

// Contact form state
const form = reactive({
  company: '',
  name: '',
  email: '',
  siteUrl: '',
  message: ''
})

const formStatus = ref('idle')
const formError = ref('')

async function submitForm() {
  formStatus.value = 'submitting'
  formError.value = ''

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })

    if (!response.ok) throw new Error('Failed to send')

    formStatus.value = 'success'
    Object.assign(form, {
      company: '',
      name: '',
      email: '',
      siteUrl: '',
      message: ''
    })
  } catch (err) {
    formStatus.value = 'error'
    formError.value = 'Something went wrong. Please email business@precisionfrontend.com directly.'
  }
}

onMounted(() => {
  document.documentElement.setAttribute('data-theme', 'dark')

  if (heroVideoRef.value && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroVideoRef.value.removeAttribute('autoplay')
    heroVideoRef.value.pause()
  }

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual'
  }
  if (!window.location.hash) {
    window.scrollTo(0, 0)
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Count-up spec readouts. Real values stay in the DOM (for crawlers, no-JS and reduced
  // motion); a counter only resets to its start value just before it scrolls into view.
  if (!prefersReducedMotion) {
    const counters = document.querySelectorAll('[data-countup]')
    const resetCounter = (el) => {
      el.textContent = formatStat(parseFloat(el.dataset.from || 0), parseInt(el.dataset.decimals || 0))
    }
    countPrimeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        // Only prime counters approaching from below; ones already on screen or scrolled past keep their value
        if (entry.boundingClientRect.top > window.innerHeight * 0.5) {
          resetCounter(entry.target)
          entry.target.dataset.primed = 'true'
        }
        countPrimeObserver.unobserve(entry.target)
      })
    }, { rootMargin: '0px 0px 300px 0px' })
    countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.target.dataset.primed === 'true') {
          runCountUp(entry.target)
          countObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.6 })
    counters.forEach(el => {
      countPrimeObserver.observe(el)
      countObserver.observe(el)
    })
  }

  if (workListRef.value) {
    const workCards = Array.from(workListRef.value.children)
    workStepObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const card = workCards.indexOf(entry.target)
          activeWorkStep.value = workStepForCard[card] ?? workBackdrops.length - 1
        }
      })
    }, { rootMargin: '-50% 0px -50% 0px' })
    workCards.forEach(card => workStepObserver.observe(card))
  }

  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', handleScroll, { passive: true })
  handleScroll()

  if (prefersReducedMotion) {
    introComplete.value = true
  } else {
    setTimeout(() => {
      introComplete.value = true
    }, 100)
  }

  // Process cards active state observer (mobile)
  const isMobile = window.matchMedia('(max-width: 768px)').matches
  if (isMobile && processCardsRef.value) {
    const cards = processCardsRef.value.querySelectorAll('.process-card')
    processObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = Array.from(cards).indexOf(entry.target)
          if (index !== -1) {
            activeProcessIndex.value = index
          }
        }
      })
    }, {
      root: processCardsRef.value,
      threshold: 0.6
    })

    cards.forEach(card => processObserver.observe(card))
  }

  const animatedElements = document.querySelectorAll('[data-animate]')

  if (prefersReducedMotion) {
    animatedElements.forEach(el => el.classList.add('animate-in'))
    return
  }

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  }

  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target
        const delay = element.dataset.delay || 0

        setTimeout(() => {
          element.classList.add('animate-in')
        }, parseInt(delay))

        observer.unobserve(element)
      }
    })
  }, observerOptions)

  animatedElements.forEach(el => observer.observe(el))
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleScroll)
  if (countObserver) {
    countObserver.disconnect()
    countObserver = null
  }
  if (countPrimeObserver) {
    countPrimeObserver.disconnect()
    countPrimeObserver = null
  }
  if (workStepObserver) {
    workStepObserver.disconnect()
    workStepObserver = null
  }
  document.body.classList.remove('scrolled-past-intro')
  if (observer) {
    observer.disconnect()
    observer = null
  }
  if (processObserver) {
    processObserver.disconnect()
    processObserver = null
  }
})

// Core offerings. Platform list is the source of truth for the stack (keep llms.txt in sync).
const platforms = ['Drupal 11/12', 'PHP / Symfony', 'WordPress / Gutenberg / ACF', 'Adobe AEM', 'Shopify / Liquid']

const offerings = [
  {
    number: '01',
    title: 'Enterprise CMS Modernization',
    summary: 'For platforms that have outgrown their original build: upgraded, rebuilt, or migrated onto foundations that stay fast and maintainable.',
    detail: 'Work typically starts with an assessment of the current platform, then moves through a phased plan: architecture, a component system, content migration, and a launch your team can run without me.',
    showPlatforms: true,
    items: [
      'Upgrades and migrations to Drupal 11/12, including Drupal 7 and other end-of-life platforms',
      'Experience design, design systems, and component libraries',
      'Performance and accessibility',
      'Multi-site and white-label architectures',
      'Headless and composable options',
      'Platform audits and modernization plans'
    ]
  },
  {
    number: '02',
    title: 'Agency Development Partnerships',
    summary: 'Senior CMS and frontend engineering for creative and digital agencies, scoped per project or ongoing.',
    detail: 'Same stack, delivered under your brand or alongside your team. Most of the work below was delivered inside a digital agency, the same way this partnership works: shared timelines, client reviews, and clean handoffs.',
    showPlatforms: false,
    items: [
      'White-label delivery',
      'Technical scoping and estimates',
      'Complex builds and integrations',
      'Rescue and stabilization of troubled projects',
      'Handoff-ready code and documentation'
    ]
  }
]

const alsoAvailable = ['Custom tools, calculators, and portals', 'Technical advisory and fractional leadership']

// Who it's for. Industries in `experience` are backed by the work below; target
// industries (insurance/finance, industrial) appear only as audience copy, never as clients.
const audiences = [
  {
    title: 'Organizations with platforms to modernize',
    description: 'Established companies and institutions running Drupal, WordPress, or AEM, with a real platform and a lean in-house team. Including higher education, healthcare, energy and utilities, insurance and financial services, and industrial businesses.'
  },
  {
    title: 'Agencies that need senior engineering',
    description: 'Creative and digital agencies that need a senior CMS engineer on client work: white-label or alongside your team, from architecture through launch.'
  }
]
const experience = ['Higher education', 'Healthcare & health tech', 'Energy & utilities', 'Publishing']

// Selected work. All of it predates Precision Frontend, so each project states
// where it was delivered and Kyle's role. Facts match kylelangford.com case studies.
const projects = [
  {
    title: 'Demand Response Earnings Calculator',
    client: 'Energy company',
    deliveredAt: 'Delivered at Brunello, Inc.',
    role: 'UX Development & Data Architecture',
    tech: 'Vue, Python, Adobe AEM',
    description: 'A savings calculator that helps commercial customers estimate their earnings from demand response programs across the US and Canada.',
    challenge: 'About 400,000 ZIP and postal code records stored as individual AEM Content Fragments.',
    solution: 'A Python pipeline that consolidates the records into roughly 130 JSON shards, loaded on demand and packaged for AEM.',
    result: 'The deployment package went from several gigabytes to roughly 1.5 MB.',
    stats: [
      { value: 400000, label: 'Location records' },
      { prefix: '~', value: 130, label: 'JSON shards' },
      { prefix: '~', value: 1.5, decimals: 1, suffix: ' MB', label: 'Deploy package, from several GB' }
    ],
    features: ['Multi-step form with validation', 'Location-based program matching', 'Python data pipeline', 'Enterprise CMS integration'],
    image: '/images/work/demand-response-calculator.webp',
    imageAlt: 'Demand Response Earnings Calculator: zip code, industry, and load curtailment slider steps'
  },
  {
    title: 'Healthcare Microsite & Theming Platform',
    client: 'Linkwell Health',
    deliveredAt: 'Delivered at Brunello, Inc.',
    role: 'Theme Architecture & UX Development',
    tech: 'Drupal, React',
    description: 'A shared Drupal theming layer that runs approximately 10–20 healthcare microsites from a common foundation, with React components for custom projects and integrations with APIs and structured feeds.',
    stats: [
      { prefix: '10–', from: 10, value: 20, label: 'Microsites on one theme' }
    ],
    features: ['Shared theming layer', 'Multi-site architecture', 'React components', 'API and feed integrations'],
    quote: {
      text: 'Kyle was a thoughtful and reliable partner who understood both the technical and operational constraints of enterprise delivery.',
      attribution: 'Jed H., Engineering Director'
    }
  },
  {
    title: 'Alumni Magazine Redesign',
    client: 'Princeton Alumni Weekly',
    deliveredAt: 'Delivered at Brunello, Inc.',
    role: 'UX Lead',
    tech: 'Drupal, component system',
    description: 'A responsive redesign planned as a component system from the start, then built in Drupal.',
    result: '41 pages built from approximately 30 core components and about 100 documented variations.',
    stats: [
      { value: 41, label: 'Pages' },
      { prefix: '~', value: 30, label: 'Core components' },
      { prefix: '~', value: 100, label: 'Documented variations' }
    ],
    features: ['Wireframing', 'Responsive design', 'Documented component system', 'Drupal build']
  },
  {
    title: 'Component-Based Email Builder',
    client: 'Drizly',
    deliveredAt: 'Freelance, via Raskyl, LLC, with a design partner',
    role: 'Application Design & Development',
    tech: 'AngularJS',
    description: 'A custom application that lets the marketing team assemble email campaigns from pre-approved components, without developer involvement.',
    challenge: 'Producing high-volume campaigns took developer time on every send.',
    solution: 'The visual system translated into reusable, production-ready email components inside a custom builder.',
    result: 'Marketing builds campaigns from roughly a dozen reusable templates and components.',
    stats: [
      { prefix: '~', value: 12, label: 'Reusable templates and components' }
    ],
    features: ['Drag-and-drop components', 'Real-time preview', 'Production-ready HTML export', 'Litmus testing integration'],
    image: '/images/work/drizly-email-builder.webp',
    imageAlt: 'Drizly email builder: project list, live email preview, and block editor fields'
  }
]

// Approach principles
const principles = [
  { step: '01', title: 'Understand the system first', description: 'Every engagement starts with how things work today: the platform, the content, the team, and the constraints, before anything is proposed.' },
  { step: '02', title: 'Design and engineering together', description: 'Experience design and technical reality are handled in the same conversation, so the taste in the design survives the build.' },
  { step: '03', title: 'Built to be maintained', description: 'Clear component boundaries, documented decisions, and code the next developer can work in. The work has to outlast the handoff.' },
  { step: '04', title: 'Performance and accessibility by default', description: 'Speed, semantic markup, and accessible interaction are part of the build, not a line item added at the end.' }
]

// Engagement types (no pricing; commercial terms are still an open decision)
const engagements = [
  { title: 'Platform assessment', tag: 'Start here', description: 'A short, fixed-scope review of your current platform: what is working, what is at risk, and a phased modernization plan you can act on with or without me.' },
  { title: 'Fixed-scope projects', description: 'An upgrade, migration, component system, or rebuild, scoped up front and delivered end to end.' },
  { title: 'Ongoing capacity', description: 'Senior engineering on a recurring basis, for agencies with a pipeline of client work or teams with a steady backlog.' }
]

// Testimonials (from kylelangford.com; about Kyle's work at prior firms)
const testimonials = [
  {
    text: "Kyle's depth of experience across various disciplines of design make him a powerful leader and well rounded professional.",
    name: 'Joseph H.',
    title: 'Senior Frontend Developer'
  },
  {
    text: 'Kyle was great to work with. He took ideas from the marketing team and made them come to life.',
    name: 'Michelle O.',
    title: 'Marketing Manager'
  },
  {
    text: 'Kyle is an excellent designer who brought creative ideas to bear on our projects.',
    name: 'Tom W.',
    title: 'Design Principal'
  }
]
</script>

<template>
  <!-- HERO BACKGROUND VIDEO (fixed behind the intro; fades with it) -->
  <div
    class="hero-video-layer"
    aria-hidden="true"
    :style="{ opacity: introOpacity, visibility: introHidden ? 'hidden' : 'visible' }"
  >
    <video
      ref="heroVideoRef"
      class="hero-video"
      src="/videos/hero.mp4"
      poster="/videos/hero-poster.jpg"
      autoplay
      muted
      loop
      playsinline
      preload="auto"
      disablepictureinpicture
    ></video>
    <div class="hero-video-scrim"></div>
  </div>

  <!-- HERO (fixed intro screen; fades as you scroll) -->
  <section
    id="intro"
    class="intro-screen"
    aria-labelledby="hero-heading"
    :inert="introHidden || undefined"
    :style="{
      opacity: introOpacity,
      transform: `translateY(${introTranslateY}px)`
    }"
  >
    <div class="intro-content" :class="{ 'intro-visible': introComplete && !introHidden }">
      <!-- Top band -->
      <div class="intro-top">
        <p class="intro-eyebrow">CMS Modernization · Agency Partnerships</p>
      </div>

      <!-- Main band -->
      <div class="intro-main">
        <h1 id="hero-heading" class="intro-headline font-display">
          Websites built like <span class="text-orange">precision machines.</span>
        </h1>
        <p class="intro-subline text-offwhite">
          Enterprise CMS modernization for established organizations, and senior engineering for the agencies that
          build for them. Built with taste, by the engineer you talk to.
        </p>
        <div class="intro-actions">
          <a href="#contact" class="btn-primary">Discuss a project</a>
          <a href="#capabilities" class="btn-ghost">See services</a>
        </div>
      </div>

      <!-- Bottom band -->
      <div class="intro-bottom">
        <p class="intro-spec">
          <span>Drupal</span><span class="intro-spec-dot" aria-hidden="true">·</span><span>WordPress</span><span class="intro-spec-dot" aria-hidden="true">·</span><span>Adobe AEM</span><span class="intro-spec-dot" aria-hidden="true">·</span><span>Shopify</span><span class="intro-spec-dot" aria-hidden="true">·</span><span>Integrations</span>
        </p>
        <div class="intro-scroll-hint" aria-hidden="true">
          <Icon name="arrow-down" size="20" class="intro-arrow" />
        </div>
      </div>
    </div>
  </section>

  <!-- Spacer -->
  <div class="h-screen" aria-hidden="true"></div>

  <!-- PAGE NAV -->
  <nav class="page-nav" aria-label="Page sections" :style="{ '--gauge': gaugeProgress }">
    <div class="gauge-track" aria-hidden="true">
      <span class="gauge-needle"></span>
    </div>
    <button
      v-for="section in sections"
      :key="section.id"
      @click="scrollToSection(section.id)"
      class="nav-dot"
      :class="{ 'nav-dot-active': activeSection === section.id }"
      :aria-label="section.label"
      :aria-current="activeSection === section.id ? 'true' : undefined"
    >
      <span class="nav-dot-label">{{ section.label }}</span>
      <span class="nav-dot-inner"></span>
    </button>
    <span class="gauge-readout" aria-hidden="true">{{ gaugeReadout }}</span>
  </nav>

  <!-- INTRODUCTION -->
  <section class="hero-glow-container" aria-labelledby="introduction-heading">
    <div class="glow-orb glow-orb-1" aria-hidden="true"></div>
    <div class="glow-orb glow-orb-2" aria-hidden="true"></div>

    <div class="container py-16 md:py-32 relative z-10">
      <div class="hero-content">
        <h2 id="introduction-heading" class="heading-hero">
          Digital work breaks down at the seams.
        </h2>
        <p class="content-spacing text-lead lead-content">
          Between design and code, between a CMS and the people who run it, between launch and year three.
        </p>
        <p class="content-spacing text-body lead-content">
          Precision Frontend works in those seams. I bring experience design, engineering depth, and systems thinking to a single point of contact, and build platforms that feel considered to use and stay fast, accessible, and maintainable after handoff.
        </p>
      </div>

      <div class="audience-grid" aria-label="Who it's for">
        <div v-for="aud in audiences" :key="aud.title" class="audience-item">
          <h3 class="audience-title">{{ aud.title }}</h3>
          <p class="text-slate text-sm mt-2">{{ aud.description }}</p>
        </div>
      </div>
      <p class="audience-experience">
        <span class="audience-experience-label">Experience in</span>
        <template v-for="(ind, i) in experience" :key="ind">
          <span v-if="i" class="intro-spec-dot" aria-hidden="true">·</span><span>{{ ind }}</span>
        </template>
      </p>
    </div>
  </section>

  <!-- CAPABILITIES -->
  <section id="capabilities" class="bg-ink" aria-labelledby="capabilities-heading">
    <div class="container section-padding">
      <div class="max-w-3xl">
        <h2 id="capabilities-heading" class="heading-section" data-animate="fade-up">
          Services
        </h2>
        <p class="content-spacing text-lead" data-animate="fade-up" data-delay="100">
          Two core offerings: one for organizations that own a platform, one for the agencies that build them.
        </p>
      </div>

      <article
        v-for="(offer, index) in offerings"
        :key="offer.number"
        class="card"
        :class="index === 0 ? 'mt-10' : 'mt-6 md:mt-8'"
        data-animate="fade-up"
        :data-delay="100 + index * 50"
        :aria-labelledby="`offer-${offer.number}-heading`"
      >
        <div class="grid lg:grid-cols-2 gap-6 lg:gap-12">
          <div>
            <p class="font-display text-orange text-2xl font-bold">{{ offer.number }}</p>
            <h3 :id="`offer-${offer.number}-heading`" class="heading-card mt-2">{{ offer.title }}</h3>
            <p class="content-spacing-sm text-offwhite">{{ offer.summary }}</p>
            <p class="content-spacing text-body">{{ offer.detail }}</p>
            <div v-if="offer.showPlatforms" class="content-spacing">
              <p class="platform-label">Platforms</p>
              <ul class="platform-tags">
                <li v-for="p in platforms" :key="p" class="platform-tag">{{ p }}</li>
              </ul>
            </div>
          </div>
          <ul class="space-y-4 self-center">
            <li
              v-for="item in offer.items"
              :key="item"
              class="flex items-start gap-2 text-offwhite"
            >
              <Icon name="check" size="20" class="text-orange flex-shrink-0 mt-0.5" />
              {{ item }}
            </li>
          </ul>
        </div>
      </article>

      <p class="also-available" data-animate="fade-up" data-delay="150">
        <span class="also-available-label">Also available</span>
        <template v-for="(item, i) in alsoAvailable" :key="item">
          <span v-if="i" class="intro-spec-dot" aria-hidden="true">·</span><span>{{ item }}</span>
        </template>
      </p>
    </div>
  </section>

  <!-- SELECTED WORK -->
  <section id="work" class="bg-ink work-section" aria-labelledby="work-heading">
    <div class="work-backdrop" aria-hidden="true">
      <div class="work-backdrop-frame">
        <img
          v-for="(step, i) in workBackdrops"
          :key="step.src"
          :src="step.src"
          :style="{ '--step-opacity': step.opacity }"
          alt=""
          class="work-backdrop-image"
          :class="{ 'is-active': activeWorkStep === i }"
          loading="lazy"
          decoding="async"
        />
        <div class="work-backdrop-scrim"></div>
      </div>
    </div>
    <div class="container section-padding relative">
      <div class="max-w-3xl">
        <h2 id="work-heading" class="heading-section" data-animate="fade-up">
          Selected Work
        </h2>
        <p class="content-spacing text-lead" data-animate="fade-up" data-delay="100">
          Enterprise CMS work across energy, healthcare, higher education, and publishing. Each project notes where it was delivered and my role.
        </p>
      </div>

      <div ref="workListRef" class="actions-spacing space-y-8 md:space-y-16">
        <article
          v-for="(project, index) in projects"
          :key="project.title"
          class="card"
          data-animate="fade-up"
          :data-delay="100 + (index * 100)"
        >
          <div
            v-if="showWorkImages && project.image"
            class="mb-8 rounded-lg overflow-hidden bg-surface aspect-video flex items-center justify-center"
          >
            <img
              :src="project.image"
              :alt="project.imageAlt || project.title + ' screenshot'"
              class="w-full h-full object-contain p-6"
              loading="lazy"
            />
          </div>

          <div class="flex flex-col lg:flex-row lg:items-start gap-8">
            <div class="lg:w-2/3">
              <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
                <span class="text-orange font-semibold">{{ project.client }}</span>
                <span class="text-slate text-sm">{{ project.tech }}</span>
              </div>
              <h3 class="heading-card mb-2">{{ project.title }}</h3>
              <p class="text-slate text-sm mb-4">
                {{ project.deliveredAt }} · Role: {{ project.role }}
              </p>
              <p class="text-body mb-6">{{ project.description }}</p>

              <dl v-if="project.stats" class="spec-readout mb-6">
                <div v-for="stat in project.stats" :key="stat.label" class="spec-readout-item">
                  <dt class="spec-readout-label">{{ stat.label }}</dt>
                  <dd class="spec-readout-value">
                    <span class="sr-only">{{ stat.prefix }}{{ formatStat(stat.value, stat.decimals) }}{{ stat.suffix }}</span>
                    <span aria-hidden="true">{{ stat.prefix }}<span
                      data-countup
                      :data-to="stat.value"
                      :data-from="stat.from || 0"
                      :data-decimals="stat.decimals || 0"
                    >{{ formatStat(stat.value, stat.decimals) }}</span>{{ stat.suffix }}</span>
                  </dd>
                </div>
              </dl>

              <div
                v-if="project.challenge || project.solution || project.result"
                class="grid md:grid-cols-3 gap-4 mb-6"
              >
                <div v-if="project.challenge">
                  <p class="text-orange text-xs font-semibold uppercase tracking-wide mb-1">Challenge</p>
                  <p class="text-slate text-sm">{{ project.challenge }}</p>
                </div>
                <div v-if="project.solution">
                  <p class="text-orange text-xs font-semibold uppercase tracking-wide mb-1">Solution</p>
                  <p class="text-slate text-sm">{{ project.solution }}</p>
                </div>
                <div v-if="project.result">
                  <p class="text-orange text-xs font-semibold uppercase tracking-wide mb-1">Result</p>
                  <p class="text-slate text-sm">{{ project.result }}</p>
                </div>
              </div>

              <figure v-if="project.quote" class="project-quote">
                <blockquote class="text-offwhite">“{{ project.quote.text }}”</blockquote>
                <figcaption class="text-slate text-sm mt-2">{{ project.quote.attribution }}</figcaption>
              </figure>
            </div>

            <div class="lg:w-1/3">
              <p class="text-offwhite text-sm font-semibold mb-3">Highlights</p>
              <ul class="space-y-2">
                <li
                  v-for="feature in project.features"
                  :key="feature"
                  class="flex items-center gap-2 text-slate text-sm"
                >
                  <Icon name="check" size="16" class="text-orange flex-shrink-0" />
                  {{ feature }}
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- APPROACH -->
  <section id="approach" class="bg-ink" aria-labelledby="approach-heading">
    <div class="container section-padding">
      <div class="max-w-3xl mb-8 md:mb-16">
        <h2 id="approach-heading" class="heading-section" data-animate="fade-up">
          Approach
        </h2>
        <p class="content-spacing text-lead" data-animate="fade-up" data-delay="100">
          How an engagement runs, from the first conversation to handoff.
        </p>
      </div>

      <div ref="processCardsRef" class="process-cards">
        <div
          v-for="(principle, index) in principles"
          :key="principle.step"
          class="process-card"
          :class="{ 'is-active': activeProcessIndex === index }"
          :style="{ animationDelay: `${index * 2}s` }"
        >
          <div class="text-6xl font-display text-orange" aria-hidden="true">{{ principle.step }}</div>
          <div>
            <h3 class="text-offwhite font-semibold text-xl mb-3">{{ principle.title }}</h3>
            <p class="text-body text-sm">{{ principle.description }}</p>
          </div>
        </div>
      </div>

      <!-- Mobile dot indicators -->
      <div class="flex justify-center gap-2 mt-6 sm:hidden" aria-hidden="true">
        <span
          v-for="(principle, index) in principles"
          :key="'dot-' + index"
          class="w-2 h-2 rounded-full transition-colors"
          :class="activeProcessIndex === index ? 'bg-orange' : 'bg-orange/30'"
        ></span>
      </div>

      <div class="mt-16">
        <h3 class="text-offwhite font-semibold text-xl mb-6" data-animate="fade-up">Ways to work together</h3>
        <div class="grid md:grid-cols-3 gap-5 md:gap-8">
          <div
            v-for="(item, index) in engagements"
            :key="item.title"
            class="p-5 rounded-lg gradient-border"
            data-animate="fade-up"
            :data-delay="100 + (index * 50)"
          >
            <p v-if="item.tag" class="engagement-tag">{{ item.tag }}</p>
            <h4 class="text-orange font-semibold mb-2">{{ item.title }}</h4>
            <p class="text-slate text-sm">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ABOUT -->
  <section id="about" class="bg-ink" aria-labelledby="about-heading">
    <div class="container section-padding">
      <div class="grid lg:grid-cols-5 gap-8 md:gap-12 lg:gap-20">
        <div class="lg:col-span-3">
          <h2 id="about-heading" class="heading-section" data-animate="fade-up">
            About the practice
          </h2>
          <p class="content-spacing text-lead" data-animate="fade-up" data-delay="100">
            Precision Frontend is the independent practice of Kyle Langford, a frontend architect and technical lead based in Boston.
          </p>
          <p class="content-spacing text-body" data-animate="fade-up" data-delay="150">
            I've spent more than fifteen years building on enterprise CMS platforms, mostly Drupal and PHP, along with WordPress, Adobe AEM, and Shopify. That work has covered frontend architecture, component systems, and platform migrations for organizations in healthcare, higher education, energy, and publishing. Many of those roles were UX roles, so the details people see and feel get the same attention as the architecture underneath.
          </p>
          <p class="content-spacing text-body" data-animate="fade-up" data-delay="200">
            The practice is deliberately small. You work with me directly, from scoping through delivery: the person who plans the work is the person who builds it.
          </p>
          <p class="content-spacing" data-animate="fade-up" data-delay="250">
            <a href="https://kylelangford.com" target="_blank" rel="noopener" class="text-orange hover:underline">
              Full portfolio and career history at kylelangford.com<span class="sr-only"> (opens in a new tab)</span> →
            </a>
          </p>
        </div>
      </div>

      <h3 class="sr-only">What collaborators say</h3>
      <div class="mt-10 md:mt-16 grid md:grid-cols-3 gap-5 md:gap-8">
        <figure
          v-for="(t, index) in testimonials"
          :key="t.name"
          class="p-6 rounded-lg gradient-border"
          data-animate="fade-up"
          :data-delay="100 + (index * 50)"
        >
          <blockquote class="text-offwhite">“{{ t.text }}”</blockquote>
          <figcaption class="mt-4 text-sm">
            <span class="text-offwhite font-semibold">{{ t.name }}</span>
            <span class="text-slate">, {{ t.title }}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>

  <!-- CONTACT -->
  <section id="contact" class="bg-ink" aria-labelledby="contact-heading">
    <div class="container section-padding">
      <div class="max-w-2xl mx-auto">
        <div class="text-center mb-12">
          <h2 id="contact-heading" class="heading-section" data-animate="fade-up">
            Discuss a project
          </h2>
          <p class="content-spacing text-body" data-animate="fade-up" data-delay="100">
            Planning a CMS modernization, or need senior engineering on an agency project? Tell me what you're working on. I'll read it myself and reply with a few questions and a time to talk.
          </p>
        </div>

        <!-- Success State -->
        <div v-if="formStatus === 'success'" class="card text-center" role="status">
          <div class="text-5xl mb-4" aria-hidden="true">&#10003;</div>
          <h3 class="heading-card">Message received</h3>
          <p class="content-spacing text-body">
            Thanks for reaching out. I'll review the details and be in touch.
          </p>
        </div>

        <!-- Form -->
        <form v-else @submit.prevent="submitForm" class="card" data-animate="fade-up">
          <div class="grid md:grid-cols-2 gap-6">
            <div>
              <label for="company" class="block text-sm font-medium text-offwhite mb-2">Company</label>
              <input
                type="text"
                id="company"
                v-model="form.company"
                required
                autocomplete="organization"
                class="form-input"
                placeholder="Acme Inc"
              />
            </div>
            <div>
              <label for="name" class="block text-sm font-medium text-offwhite mb-2">Your Name</label>
              <input
                type="text"
                id="name"
                v-model="form.name"
                required
                autocomplete="name"
                class="form-input"
                placeholder="Jane Smith"
              />
            </div>
          </div>

          <div class="grid md:grid-cols-2 gap-6 mt-6">
            <div>
              <label for="email" class="block text-sm font-medium text-offwhite mb-2">Email</label>
              <input
                type="email"
                id="email"
                v-model="form.email"
                required
                autocomplete="email"
                class="form-input"
                placeholder="jane@acme.com"
              />
            </div>
            <div>
              <label for="siteUrl" class="block text-sm font-medium text-offwhite mb-2">
                Website URL <span class="text-slate font-normal">(optional)</span>
              </label>
              <input
                type="url"
                id="siteUrl"
                v-model="form.siteUrl"
                autocomplete="url"
                class="form-input"
                placeholder="https://acme.com"
              />
            </div>
          </div>

          <div class="mt-6">
            <label for="message" class="block text-sm font-medium text-offwhite mb-2">
              What are you working on?
            </label>
            <textarea
              id="message"
              v-model="form.message"
              rows="5"
              required
              class="form-input"
              placeholder="A platform migration, a design system, a custom tool, or a partnership on an upcoming client project..."
            ></textarea>
          </div>

          <div v-if="formStatus === 'error'" role="alert" class="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
            {{ formError }}
          </div>

          <div class="mt-8">
            <button
              type="submit"
              class="btn-primary w-full justify-center"
              :disabled="formStatus === 'submitting'"
            >
              <span v-if="formStatus === 'submitting'">Sending...</span>
              <span v-else>Send inquiry</span>
            </button>
          </div>
        </form>

        <p class="text-center text-sm text-slate mt-6" data-animate="fade-up" data-delay="150">
          Prefer email? <a href="mailto:business@precisionfrontend.com" class="text-orange hover:underline">business@precisionfrontend.com</a>
        </p>
      </div>
    </div>
  </section>

  <!-- END FRAME: closing shot, tail lights fading out before the footer -->
  <div class="end-frame" aria-hidden="true">
    <picture>
      <source media="(max-width: 767px)" srcset="/images/end-mobile.webp" />
      <img
        src="/images/end.webp"
        alt=""
        class="end-frame-image"
        data-animate="end-reveal"
        loading="lazy"
        decoding="async"
      />
    </picture>
  </div>
</template>
