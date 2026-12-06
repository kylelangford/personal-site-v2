<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ServicePage from '../components/ServicePage.vue'
import { serviceBySlug, servicePath, servicePagesPublished } from '../data/services'
import { usePageHead } from '../composables/usePageHead'

const route = useRoute()
const service = computed(() => serviceBySlug(String(route.params.slug)))

// Unpublished service pages stay out of search results
usePageHead(() => service.value && {
  title: service.value.metaTitle,
  description: service.value.metaDescription,
  path: servicePath(service.value.slug)
}, { noindex: !servicePagesPublished })
</script>

<template>
  <ServicePage v-if="service" :key="service.slug" :service="service" />
</template>
