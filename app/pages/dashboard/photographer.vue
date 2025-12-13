<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'
import { usePhotographer } from '~/composables/usePhotographer'
import type { PhotographerProfile, Booking, Package, Album } from '~/types'

definePageMeta({
  middleware: ['auth', 'photographer']
})

const auth = useAuth()
const photographer = usePhotographer()

// Data
const profile = ref<PhotographerProfile | null>(null)
const bookings = ref<Booking[]>([])
const packages = ref<Package[]>([])
const albums = ref<Album[]>([])
const isLoading = ref(true)

async function fetchData() {
  isLoading.value = true
  try {
    const [profileData, bookingsData, packagesData, albumsData] = await Promise.all([
      photographer.getProfile(),
      photographer.getPhotographerBookings(),
      photographer.getPackages(),
      photographer.getAlbums()
    ])
    profile.value = profileData
    bookings.value = bookingsData
    packages.value = packagesData
    albums.value = albumsData
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchData()
})

// Status badge colors
function getStatusColor(status: string) {
  switch (status) {
    case 'CONFIRMED': return 'success'
    case 'PENDING': return 'warning'
    case 'COMPLETED': return 'primary'
    case 'CANCELLED': return 'error'
    case 'EXPIRED': return 'neutral'
    default: return 'neutral'
  }
}

// Stats
const stats = computed(() => ({
  totalBookings: bookings.value.length,
  confirmedBookings: bookings.value.filter(b => b.status === 'CONFIRMED').length,
  completedBookings: bookings.value.filter(b => b.status === 'COMPLETED').length,
  totalPackages: packages.value.length,
  totalAlbums: albums.value.length
}))

useSeoMeta({
  title: 'Photographer Dashboard - LensConnect',
  description: 'Manage your profile, packages, and bookings.'
})
</script>

<template>
  <UPage>
    <UPageHero
      :title="`Welcome, ${auth.user.value?.name || 'Photographer'}!`"
      description="Manage your photography business from one place."
    />

    <!-- Stats Overview -->
    <UPageSection>
      <div class="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <UCard class="text-center">
          <p class="text-3xl font-bold text-primary">{{ stats.totalBookings }}</p>
          <p class="text-sm text-muted">Total Bookings</p>
        </UCard>
        <UCard class="text-center">
          <p class="text-3xl font-bold text-success">{{ stats.confirmedBookings }}</p>
          <p class="text-sm text-muted">Confirmed</p>
        </UCard>
        <UCard class="text-center">
          <p class="text-3xl font-bold">{{ stats.completedBookings }}</p>
          <p class="text-sm text-muted">Completed</p>
        </UCard>
        <UCard class="text-center">
          <p class="text-3xl font-bold">{{ stats.totalPackages }}</p>
          <p class="text-sm text-muted">Packages</p>
        </UCard>
        <UCard class="text-center">
          <p class="text-3xl font-bold">{{ stats.totalAlbums }}</p>
          <p class="text-sm text-muted">Albums</p>
        </UCard>
      </div>
    </UPageSection>

    <!-- Quick Actions -->
    <UPageSection>
      <h2 class="text-xl font-semibold mb-4">Manage Your Business</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <UCard>
          <template #header>
            <div class="flex items-center gap-2">
              <span class="text-2xl">👤</span>
              <h3 class="font-semibold">Profile</h3>
            </div>
          </template>
          <p class="text-muted mb-4">Update your bio, location, and categories.</p>
          <div class="space-y-2">
            <p v-if="profile?.location" class="text-sm">📍 {{ profile.location }}</p>
            <p v-if="profile?.categories?.length" class="text-sm">
              🏷️ {{ profile.categories.join(', ') }}
            </p>
          </div>
        </UCard>

        <UCard>
          <template #header>
            <div class="flex items-center gap-2">
              <span class="text-2xl">📦</span>
              <h3 class="font-semibold">Packages</h3>
            </div>
          </template>
          <p class="text-muted mb-4">{{ packages.length }} package(s) available.</p>
          <div class="space-y-1">
            <p v-for="pkg in packages.slice(0, 3)" :key="pkg.id" class="text-sm">
              {{ pkg.name }} - ${{ pkg.price }}
            </p>
          </div>
        </UCard>

        <UCard>
          <template #header>
            <div class="flex items-center gap-2">
              <span class="text-2xl">🖼️</span>
              <h3 class="font-semibold">Portfolio</h3>
            </div>
          </template>
          <p class="text-muted mb-4">{{ albums.length }} album(s) created.</p>
          <div class="space-y-1">
            <p v-for="album in albums.slice(0, 3)" :key="album.id" class="text-sm">
              {{ album.name }} ({{ album.images?.length || 0 }} images)
            </p>
          </div>
        </UCard>
      </div>
    </UPageSection>

    <!-- Recent Bookings -->
    <UPageSection>
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-semibold">Recent Bookings</h2>
        <UButton color="neutral" variant="outline" size="sm" @click="fetchData">
          Refresh
        </UButton>
      </div>

      <!-- Loading -->
      <div v-if="isLoading" class="space-y-4">
        <div v-for="i in 3" :key="i" class="h-24 rounded-lg bg-muted animate-pulse" />
      </div>

      <!-- Bookings -->
      <div v-else-if="bookings.length > 0" class="space-y-4">
        <UCard v-for="b in bookings.slice(0, 5)" :key="b.id">
          <div class="flex justify-between items-start">
            <div>
              <h3 class="font-semibold">{{ b.package?.name || 'Photography Package' }}</h3>
              <p class="text-sm text-muted">
                {{ new Date(b.eventDate).toLocaleDateString('en-US', { dateStyle: 'long' }) }}
              </p>
              <p v-if="b.client?.name" class="text-sm">
                Client: {{ b.client.name }}
              </p>
              <p v-if="b.customRequest" class="text-sm text-muted mt-1">
                "{{ b.customRequest }}"
              </p>
            </div>
            <div class="text-right">
              <UBadge :color="getStatusColor(b.status)">
                {{ b.status }}
              </UBadge>
              <p class="text-lg font-semibold mt-2">
                ${{ b.totalAmount?.toFixed(2) || '0.00' }}
              </p>
            </div>
          </div>
        </UCard>
      </div>

      <!-- Empty state -->
      <UCard v-else>
        <div class="text-center py-8">
          <p class="text-muted">No bookings yet. Complete your profile and packages to attract clients!</p>
        </div>
      </UCard>
    </UPageSection>

    <!-- KYC Status -->
    <UPageSection v-if="auth.user.value?.kycStatus && auth.user.value?.kycStatus !== 'VERIFIED'">
      <UCard>
        <template #header>
          <div class="flex items-center gap-2">
            <span class="text-2xl">🔒</span>
            <h3 class="font-semibold">Verification Status</h3>
          </div>
        </template>
        <div v-if="auth.user.value?.kycStatus === 'PENDING'">
          <p class="text-warning mb-2">Your account is pending verification.</p>
          <p class="text-sm text-muted">Submit your ID document to get verified and start accepting bookings.</p>
        </div>
        <div v-else-if="auth.user.value?.kycStatus === 'SUBMITTED'">
          <p class="text-primary mb-2">Your verification is under review.</p>
          <p class="text-sm text-muted">We'll notify you once your account is verified.</p>
        </div>
        <div v-else-if="auth.user.value?.kycStatus === 'REJECTED'">
          <p class="text-error mb-2">Your verification was rejected.</p>
          <p class="text-sm text-muted">Please resubmit your ID document with clearer images.</p>
        </div>
      </UCard>
    </UPageSection>
  </UPage>
</template>
