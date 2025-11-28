<script setup lang="ts">
const route = useRoute()
const { data: photographer } = await useAsyncData(route.path, () => {
  return queryCollection('photographers').path(route.path).first()
})

if (!photographer.value) {
  throw createError({ statusCode: 404, statusMessage: 'Photographer not found', fatal: true })
}

useSeoMeta({
  title: photographer.value?.title,
  ogTitle: photographer.value?.title,
  description: photographer.value?.description,
  ogDescription: photographer.value?.description
})
</script>

<template>
  <UPage v-if="photographer">
    <UPageHero
      :title="photographer.title"
      :description="photographer.description"
      align="left"
    >
      <template #default>
        <UColorModeAvatar
          class="sm:rotate-4 size-36 rounded-lg"
          :light="photographer.image"
          :dark="photographer.image"
          :alt="photographer.title"
        />
      </template>
      <template #links>
        <div class="flex flex-wrap">
          <UBadge v-for="(tag, i) in photographer.tags" :key="i" variant="soft" color="primary" class="mr-2 mb-2">{{ tag }}</UBadge>
        </div>
        <p class="text-muted">{{ photographer.location }}</p>
      </template>
    </UPageHero>
    <UPageSection>
      <h2 class="text-2xl font-semibold mb-4">Portfolio</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="(item, index) in photographer.portfolio" :key="index">
          <img :src="item.src" :alt="item.alt" class="object-cover w-full h-64 rounded-lg">
        </div>
      </div>
    </UPageSection>
    <UPageSection>
      <h2 class="text-2xl font-semibold mb-4">Service Packages</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <UPageCard v-for="(pkg, index) in photographer.packages" :key="index" :title="pkg.name">
          <template #description>
            <p class="font-bold text-xl">${{ pkg.price }}</p>
            <ul class="list-disc list-inside mt-2">
              <li v-for="(deliverable, i) in pkg.deliverables" :key="i">{{ deliverable }}</li>
            </ul>
          </template>
        </UPageCard>
      </div>
    </UPageSection>
  </UPage>
</template>
