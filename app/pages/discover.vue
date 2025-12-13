<script setup lang="ts">
import { useDiscovery } from '~/composables/useDiscovery'
import type { SearchFilters, FeaturedPhotographer, Category } from '~/types'

const discovery = useDiscovery()

// Local content fallback
const { data: contentPhotographers } = await useAsyncData('content-photographers', () => {
  return queryCollection('photographers').all()
})

// API-fetched photographers
const photographers = ref<FeaturedPhotographer[]>([])
const isLoading = ref(true)
const useApiData = ref(false)

// Filter state
const filters = reactive<SearchFilters>({
  location: '',
  category: undefined,
  minPrice: undefined,
  maxPrice: undefined
})

// Category options
const categories: { value: Category | ''; label: string }[] = [
  { value: '', label: 'All Categories' },
  { value: 'WEDDING', label: 'Wedding' },
  { value: 'PREWEDDING', label: 'Pre-Wedding' },
  { value: 'PRODUCT', label: 'Product' },
  { value: 'EVENT', label: 'Event' },
  { value: 'PORTRAIT', label: 'Portrait' },
  { value: 'CORPORATE', label: 'Corporate' }
]

const selectedCategory = ref('')

// Fetch photographers from API
async function fetchPhotographers() {
  isLoading.value = true
  try {
    const searchFilters: SearchFilters = {
      ...filters,
      category: selectedCategory.value as Category || undefined
    }
    const response = await discovery.searchPhotographers(searchFilters)
    if (response.success && response.data.length > 0) {
      photographers.value = response.data
      useApiData.value = true
    }
  } catch (err) {
    console.error('API fetch failed, using content fallback:', err)
    useApiData.value = false
  } finally {
    isLoading.value = false
  }
}

// Initial fetch
onMounted(() => {
  fetchPhotographers()
})

// Watch for filter changes
watch([() => filters.location, selectedCategory], () => {
  fetchPhotographers()
}, { debounce: 300 })

// Page meta
const page = {
  title: 'Discover Photographers',
  description: 'Find the perfect photographer for your next event.'
}

useSeoMeta({
  title: page.title,
  ogTitle: page.title,
  description: page.description,
  ogDescription: page.description
})
</script>

<template>
  <UPage>
    <UPageHero
      :title="page.title"
      :description="page.description"
      :ui="{
        title: '!mx-0 text-left',
        description: '!mx-0 text-left',
      }"
    />

    <!-- Filters Section -->
    <UPageSection
      :ui="{
        container: '!pt-0 !pb-4'
      }"
    >
      <div class="flex flex-wrap gap-4 items-end">
        <UFormField label="Location" class="w-48">
          <UInput
            v-model="filters.location"
            placeholder="Search by location..."
            icon="i-lucide-map-pin"
          />
        </UFormField>

        <UFormField label="Category" class="w-48">
          <USelect
            v-model="selectedCategory"
            :options="categories"
            value-key="value"
            label-key="label"
          />
        </UFormField>

        <UFormField label="Min Price" class="w-32">
          <UInput
            v-model.number="filters.minPrice"
            type="number"
            placeholder="Min"
            icon="i-lucide-dollar-sign"
          />
        </UFormField>

        <UFormField label="Max Price" class="w-32">
          <UInput
            v-model.number="filters.maxPrice"
            type="number"
            placeholder="Max"
            icon="i-lucide-dollar-sign"
          />
        </UFormField>

        <UButton
          color="primary"
          :loading="isLoading"
          @click="fetchPhotographers"
        >
          Search
        </UButton>
      </div>
    </UPageSection>

    <!-- Results Section -->
    <UPageSection
      :ui="{
        container: '!pt-0'
      }"
    >
      <!-- Loading skeleton -->
      <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="i in 6" :key="i" class="rounded-lg bg-muted animate-pulse h-72" />
      </div>

      <!-- API-fetched photographers -->
      <UPageGrid v-else-if="useApiData && photographers.length > 0">
        <UPageCard
          v-for="(photographer, index) in photographers"
          :key="index"
          :title="photographer.name"
          :description="photographer.bio"
          :to="`/photographers/${photographer.id}`"
          orientation="vertical"
          class="group"
        >
          <template #leading>
            <span class="text-sm text-muted">
              {{ photographer.location }}
            </span>
          </template>
          <template #footer>
            <div class="flex flex-wrap gap-2">
              <UBadge
                v-for="(category, i) in photographer.categories"
                :key="i"
                variant="soft"
                color="primary"
              >
                {{ category }}
              </UBadge>
              <UBadge v-if="photographer.averageRating" variant="soft" color="warning">
                ⭐ {{ photographer.averageRating.toFixed(1) }}
              </UBadge>
            </div>
          </template>
          <img
            v-if="photographer.featuredImage || photographer.avatar"
            :src="photographer.featuredImage || photographer.avatar"
            :alt="photographer.name"
            class="object-cover w-full h-48 rounded-lg"
          >
          <div v-else class="w-full h-48 rounded-lg bg-muted flex items-center justify-center">
            <span class="text-4xl">📷</span>
          </div>
        </UPageCard>
      </UPageGrid>

      <!-- Content fallback -->
      <UPageGrid v-else-if="contentPhotographers && contentPhotographers.length > 0">
        <UPageCard
          v-for="(photographer, index) in contentPhotographers"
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

      <!-- Empty state -->
      <div v-else class="text-center py-12">
        <p class="text-muted">No photographers found. Try adjusting your filters.</p>
      </div>
    </UPageSection>
  </UPage>
</template>
