<script setup lang="ts">
const { data: page } = await useAsyncData('index', () => {
  return queryCollection('index').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { data: photographers } = await useAsyncData('photographers', () => {
  return queryCollection('photographers').limit(6).all()
})

useSeoMeta({
  title: 'LensConnect - Find Your Perfect Photographer',
  ogTitle: 'LensConnect - Find Your Perfect Photographer',
  description: 'A marketplace to connect freelance photographers with clients.',
  ogDescription: 'A marketplace to connect freelance photographers with clients.'
})
</script>

<template>
  <UPage v-if="page">
    <LandingHero :page="page" />
    <UPageSection
      :ui="{
        container: '!pt-0'
      }"
    >
      <div class="py-16">
        <h2 class="text-2xl font-semibold text-center mb-8">Featured Photographers</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <UPageCard
            v-for="(photographer, index) in photographers"
            :key="index"
            :title="photographer.title"
            :description="photographer.description"
            :to="`/photographers/${photographer.stem}`"
            orientation="vertical"
            class="group"
          >
            <template #leading>
              <span class="text-sm text-muted">
                {{ photographer.location }}
              </span>
            </template>
            <template #footer>
              <div class="flex flex-wrap">
                <UBadge v-for="(tag, i) in photographer.tags" :key="i" variant="soft" color="primary" class="mr-2 mb-2">{{ tag }}</UBadge>
              </div>
            </template>
            <img
              :src="photographer.image"
              :alt="photographer.title"
              class="object-cover w-full h-48 rounded-lg"
            >
          </UPageCard>
        </div>
      </div>
    </UPageSection>
  </UPage>
</template>
