<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import Icon from '../components/Icon.vue'
import { projects, projectBySlug, workPath } from '../data/work'
import { usePageHead } from '../composables/usePageHead'
import { servicePagesPublished, servicePath } from '../data/services'

// Offering links go to the service pages once they're published, otherwise to the homepage Services section
const offeringLink = (slug: string) => (servicePagesPublished ? servicePath(slug) : '/#capabilities')

const route = useRoute()
const project = computed(() => projectBySlug(String(route.params.slug)))
const nextProject = computed(() => {
  const i = projects.findIndex(p => p.slug === project.value?.slug)
  return projects[(i + 1) % projects.length]
})

const formatStat = (value: number, decimals = 0) =>
  value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

usePageHead(() => project.value && {
  title: `${project.value.title} – ${project.value.client} case study`,
  description: project.value.metaDescription,
  path: workPath(project.value.slug),
  image: project.value.heroImage.src
})
</script>

<template>
  <template v-if="project">
    <!-- HERO -->
    <section class="bg-ink hero-glow-container" aria-labelledby="case-heading">
      <div class="glow-orb glow-orb-1" aria-hidden="true"></div>
      <div class="glow-orb glow-orb-2" aria-hidden="true"></div>

      <div class="container pt-14 pb-10 md:pt-24 md:pb-14 relative z-10">
        <div class="max-w-3xl">
          <a href="/#work" class="inline-flex items-center gap-2 text-slate hover:text-orange transition-colors text-sm mb-6">
            <Icon name="chevron-left" size="16" />
            All work
          </a>
          <p class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span class="text-orange font-semibold">{{ project.client }}</span>
            <span class="text-slate text-sm">{{ project.tech }}</span>
          </p>
          <h1 id="case-heading" class="heading-hero text-3xl md:text-5xl mt-3">
            {{ project.title }}
          </h1>
          <p class="text-slate text-sm mt-4">{{ project.deliveredAt }} · Role: {{ project.role }}</p>
          <p class="content-spacing text-lead">{{ project.description }}</p>
        </div>

        <dl v-if="project.stats" class="spec-readout mt-8 md:mt-10 max-w-3xl">
          <div v-for="stat in project.stats" :key="stat.label" class="spec-readout-item">
            <dt class="spec-readout-label">{{ stat.label }}</dt>
            <dd class="spec-readout-value">{{ stat.prefix }}{{ formatStat(stat.value, stat.decimals) }}{{ stat.suffix }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- HERO IMAGE -->
    <div class="bg-ink">
      <div class="container">
        <figure class="case-figure case-figure-hero">
          <img
            :src="project.heroImage.src"
            :alt="project.heroImage.alt"
            :width="project.heroImage.width"
            :height="project.heroImage.height"
            fetchpriority="high"
          />
        </figure>
      </div>
    </div>

    <!-- BODY -->
    <section class="bg-ink" aria-label="Case study">
      <div class="container section-padding">
        <div class="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <article class="lg:col-span-8 case-body">
            <section v-for="section in project.sections" :key="section.heading" class="case-section">
              <h2 class="heading-card">{{ section.heading }}</h2>
              <p v-for="(paragraph, i) in section.paragraphs" :key="i" class="text-body">{{ paragraph }}</p>
              <ul v-if="section.list" class="case-list">
                <li v-for="item in section.list" :key="item">
                  <Icon name="check" size="18" class="text-orange flex-shrink-0 mt-0.5" />
                  <span>{{ item }}</span>
                </li>
              </ul>
              <figure v-if="section.image" class="case-figure">
                <img
                  :src="section.image.src"
                  :alt="section.image.alt"
                  :width="section.image.width"
                  :height="section.image.height"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption v-if="section.image.caption">{{ section.image.caption }}</figcaption>
              </figure>
            </section>

            <figure v-if="project.quote" class="project-quote case-quote">
              <blockquote class="text-offwhite">“{{ project.quote.text }}”</blockquote>
              <figcaption class="text-slate text-sm mt-2">{{ project.quote.attribution }}</figcaption>
            </figure>

            <section class="case-section" aria-labelledby="applies-heading">
              <h2 id="applies-heading" class="heading-card">Where this applies</h2>
              <div class="grid sm:grid-cols-2 gap-4">
                <a :href="offeringLink('cms-modernization')" class="case-offer">
                  <span class="case-offer-label">Enterprise CMS Modernization</span>
                  <span class="case-offer-text">{{ project.relevance.modernization }}</span>
                  <span class="case-offer-more">About the service <span aria-hidden="true">→</span></span>
                </a>
                <a :href="offeringLink('agency-partnerships')" class="case-offer">
                  <span class="case-offer-label">Agency Development Partnerships</span>
                  <span class="case-offer-text">{{ project.relevance.agency }}</span>
                  <span class="case-offer-more">About the service <span aria-hidden="true">→</span></span>
                </a>
              </div>
            </section>
          </article>

          <aside class="lg:col-span-4">
            <div class="case-aside">
              <dl class="case-facts">
                <div>
                  <dt>Client</dt>
                  <dd>{{ project.client }}</dd>
                </div>
                <div>
                  <dt>Delivered</dt>
                  <dd>{{ project.deliveredAt }}</dd>
                </div>
                <div>
                  <dt>Role</dt>
                  <dd>{{ project.role }}</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>{{ project.tech }}</dd>
                </div>
              </dl>
              <p class="text-offwhite text-sm font-semibold mt-8 mb-3">Highlights</p>
              <ul class="space-y-2">
                <li v-for="feature in project.features" :key="feature" class="flex items-center gap-2 text-slate text-sm">
                  <Icon name="check" size="16" class="text-orange flex-shrink-0" />
                  {{ feature }}
                </li>
              </ul>
              <a href="/#contact" class="btn-primary mt-8 w-full justify-center">Discuss a project</a>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- NEXT PROJECT -->
    <section class="bg-ink" aria-labelledby="next-heading">
      <div class="container pb-14 md:pb-24">
        <RouterLink :to="workPath(nextProject.slug)" class="case-next group">
          <span id="next-heading" class="case-next-label">Next project</span>
          <span class="case-next-client">{{ nextProject.client }}</span>
          <span class="case-next-title">
            {{ nextProject.title }}
            <span class="case-next-arrow" aria-hidden="true">→</span>
          </span>
        </RouterLink>
      </div>
    </section>
  </template>
</template>
