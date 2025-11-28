<script setup lang="ts">
const { data: page } = await useAsyncData('discover-page', () => {
  // We can create a specific page entry in content/pages for discover, but for now we'll hardcode it.
  return {
    title: 'Discover Photographers',
    description: 'Find the perfect photographer for your next event.'
  }
})

const { data: photographers } = await useAsyncData('photographers', () => {
  return queryCollection('photographers').all()
})

useSeoMeta({
  title: page.value?.title,
  ogTitle: page.value?.title,
  description: page.value?.description,
  ogDescription: page.value?.description
})
</script>

<template>
  <UPage v-if="page">
    <UPageHero
      :title="page.title"
      :description="page.description"
      :ui="{
        title: '!mx-0 text-left',
        description: '!mx-0 text-left',
      }"
    />
    <UPageSection
      :ui="{
        container: '!pt-0'
      }"
    >
      <UPageGrid>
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
      </UPageGrid>
    </UPageSection>
  </UPage>
</template>
