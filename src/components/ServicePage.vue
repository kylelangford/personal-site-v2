<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import Icon from './Icon.vue'
import { platforms, serviceBySlug, servicePath, tierLabels, type Service } from '../data/services'

const props = defineProps<{ service: Service }>()

const relatedServices = computed(() =>
  props.service.related.map(serviceBySlug).filter((s): s is Service => Boolean(s))
)
</script>

<template>
  <!-- HERO -->
  <section class="bg-ink hero-glow-container" aria-labelledby="service-heading">
    <div class="glow-orb glow-orb-1" aria-hidden="true"></div>
    <div class="glow-orb glow-orb-2" aria-hidden="true"></div>

    <div class="container py-16 md:py-28 relative z-10">
      <div class="max-w-3xl">
        <a href="/#capabilities" class="inline-flex items-center gap-2 text-slate hover:text-orange transition-colors text-sm mb-6">
          <Icon name="chevron-left" size="16" />
          All services
        </a>
        <p class="service-eyebrow">{{ tierLabels[service.tier] }}</p>
        <h1 id="service-heading" class="heading-hero text-3xl md:text-5xl mt-3">
          {{ service.title }}
        </h1>
        <p class="content-spacing text-lead">
          {{ service.subtitle }}
        </p>
        <div class="actions-spacing flex flex-wrap gap-4">
          <a href="/#contact" class="btn-primary">Discuss a project</a>
          <a v-if="service.work?.length" href="#relevant-work" class="btn-ghost">See relevant work</a>
        </div>
      </div>
    </div>
  </section>

  <!-- PROBLEM / WHY IT MATTERS -->
  <section class="bg-ink" aria-labelledby="problem-heading">
    <div class="container section-padding-sm">
      <div class="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
        <div>
          <h2 id="problem-heading" class="heading-section">The problem</h2>
          <p class="content-spacing text-body text-lg">{{ service.problem }}</p>
        </div>
        <div class="card">
          <h3 class="heading-service text-orange">Why it matters</h3>
          <p class="content-spacing text-body">{{ service.whyItMatters }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- SIGNS -->
  <section v-if="service.signs?.length" class="bg-ink" aria-labelledby="signs-heading">
    <div class="container section-padding-sm">
      <h2 id="signs-heading" class="heading-section">Sound familiar?</h2>
      <ul class="mt-8 md:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        <li
          v-for="sign in service.signs"
          :key="sign"
          class="p-4 md:p-5 border border-orange/20 rounded-lg text-offwhite"
        >
          {{ sign }}
        </li>
      </ul>
    </div>
  </section>

  <!-- SCOPE -->
  <section class="bg-ink" aria-labelledby="scope-heading">
    <div class="container section-padding">
      <h2 id="scope-heading" class="heading-section">What’s included</h2>
      <ul class="mt-8 md:mt-12 grid md:grid-cols-2 gap-x-12 gap-y-8 md:gap-y-10">
        <li v-for="(item, index) in service.scope" :key="item.title" class="flex gap-4">
          <span class="text-orange text-2xl font-display" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
          <div>
            <h3 class="heading-service">{{ item.title }}</h3>
            <p class="content-spacing-sm text-body">{{ item.description }}</p>
          </div>
        </li>
      </ul>

      <div v-if="service.showPlatforms" class="mt-10 md:mt-14">
        <p class="platform-label">Platforms</p>
        <ul class="platform-tags">
          <li v-for="p in platforms" :key="p" class="platform-tag">{{ p }}</li>
        </ul>
      </div>
    </div>
  </section>

  <!-- PROCESS -->
  <section v-if="service.process?.length" class="bg-ink" aria-labelledby="process-heading">
    <div class="container section-padding-sm">
      <h2 id="process-heading" class="heading-section">How it runs</h2>
      <ol class="mt-8 md:mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <li v-for="(step, index) in service.process" :key="step.title" class="service-step">
          <span class="service-step-number" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
          <h3 class="text-offwhite font-semibold mt-3">{{ step.title }}</h3>
          <p class="text-slate text-sm mt-2">{{ step.description }}</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- RELEVANT WORK -->
  <section v-if="service.work?.length" id="relevant-work" class="bg-ink" aria-labelledby="work-heading">
    <div class="container section-padding">
      <div class="max-w-3xl">
        <h2 id="work-heading" class="heading-section">Relevant work</h2>
        <p class="content-spacing text-lead">
          All of it predates Precision Frontend; each project notes where it was delivered and the founder’s role.
        </p>
      </div>
      <ul class="mt-8 md:mt-12 grid lg:grid-cols-3 gap-5 md:gap-6">
        <li v-for="item in service.work" :key="item.title" class="card">
          <p class="text-orange font-semibold text-sm">{{ item.client }}</p>
          <h3 class="heading-service mt-2">{{ item.title }}</h3>
          <p class="text-slate text-xs mt-2">{{ item.credit }}</p>
          <p class="content-spacing-sm text-body text-sm">{{ item.note }}</p>
        </li>
      </ul>
      <p class="mt-6">
        <a href="/#work" class="text-orange hover:underline text-sm">Full project details →</a>
      </p>
    </div>
  </section>

  <!-- CTA -->
  <section class="bg-ink" aria-labelledby="cta-heading">
    <div class="container section-padding-sm">
      <div class="card text-center max-w-2xl mx-auto">
        <h2 id="cta-heading" class="heading-card">Talk through your project</h2>
        <p class="content-spacing text-body">
          Describe the platform and what needs to change. Every inquiry gets a direct reply from the engineer who would do the work, with a few questions and a time to talk.
        </p>
        <div class="mt-8">
          <a href="/#contact" class="btn-primary">Discuss a project</a>
        </div>
      </div>
    </div>
  </section>

  <!-- RELATED -->
  <section v-if="relatedServices.length" class="bg-ink" aria-labelledby="related-heading">
    <div class="container section-padding-sm">
      <h2 id="related-heading" class="heading-section text-center">Related services</h2>
      <ul class="mt-8 md:mt-12 grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        <li v-for="related in relatedServices" :key="related.slug">
          <RouterLink
            :to="servicePath(related.slug)"
            class="block p-5 border border-orange/20 rounded-lg hover:border-orange/50 transition-colors group h-full"
          >
            <p class="service-eyebrow">{{ tierLabels[related.tier] }}</p>
            <h3 class="text-offwhite font-semibold mt-2 group-hover:text-orange transition-colors">{{ related.title }}</h3>
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>
