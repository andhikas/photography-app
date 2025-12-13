<script setup lang="ts">
import type { Booking } from '~/types'

definePageMeta({
  middleware: ['auth', 'client']
})

const auth = useAuth()
const booking = useBooking()

// Fetch client bookings
const bookings = ref<Booking[]>([])
const isLoading = ref(true)

async function fetchBookings() {
  isLoading.value = true
  try {
    bookings.value = await booking.getClientBookings()
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchBookings()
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

useSeoMeta({
  title: 'Client Dashboard - LensConnect',
  description: 'Manage your bookings and find photographers.'
})
</script>

<template>
  <UPage>
    <UPageHero
      :title="`Welcome, ${auth.user.value?.name || 'Client'}!`"
      description="Manage your photography bookings and discover new photographers."
    />

    <!-- Quick Actions -->
    <UPageSection>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <UCard>
          <template #header>
            <div class="flex items-center gap-2">
              <span class="text-2xl">📷</span>
              <h3 class="font-semibold">Find Photographers</h3>
            </div>
          </template>
          <p class="text-muted mb-4">Browse and search for photographers for your next event.</p>
          <UButton to="/discover" color="primary">
            Explore
          </UButton>
        </UCard>

        <UCard>
          <template #header>
            <div class="flex items-center gap-2">
              <span class="text-2xl">📅</span>
              <h3 class="font-semibold">My Bookings</h3>
            </div>
          </template>
          <p class="text-muted mb-4">{{ bookings.length }} booking(s) in your account.</p>
          <UButton color="neutral" variant="outline" @click="fetchBookings">
            Refresh
          </UButton>
        </UCard>

        <UCard>
          <template #header>
            <div class="flex items-center gap-2">
              <span class="text-2xl">👤</span>
              <h3 class="font-semibold">My Profile</h3>
            </div>
          </template>
          <p class="text-muted mb-4">View and update your account settings.</p>
          <UButton color="neutral" variant="outline" disabled>
            Coming Soon
          </UButton>
        </UCard>
      </div>
    </UPageSection>

    <!-- Bookings List -->
    <UPageSection>
      <h2 class="text-xl font-semibold mb-4">Recent Bookings</h2>

      <!-- Loading -->
      <div v-if="isLoading" class="space-y-4">
        <div v-for="i in 3" :key="i" class="h-24 rounded-lg bg-muted animate-pulse" />
      </div>

      <!-- Bookings -->
      <div v-else-if="bookings.length > 0" class="space-y-4">
        <UCard v-for="b in bookings" :key="b.id">
          <div class="flex justify-between items-start">
            <div>
              <h3 class="font-semibold">{{ b.package?.name || 'Photography Package' }}</h3>
              <p class="text-sm text-muted">
                {{ new Date(b.eventDate).toLocaleDateString('en-US', { dateStyle: 'long' }) }}
              </p>
              <p v-if="b.photographer?.user?.name" class="text-sm">
                Photographer: {{ b.photographer.user.name }}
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
          <p class="text-muted mb-4">You don't have any bookings yet.</p>
          <UButton to="/discover" color="primary">
            Find a Photographer
          </UButton>
        </div>
      </UCard>
    </UPageSection>
  </UPage>
</template>
