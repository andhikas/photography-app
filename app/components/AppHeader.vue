<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { useAuth } from '~/composables/useAuth';

defineProps<{
  links: NavigationMenuItem[]
}>()

const auth = useAuth()

// Initialize auth on mount (client-side only)
onMounted(() => {
  auth.initAuth()
})

// Compute dashboard URL based on role
const dashboardUrl = computed(() => {
  if (!auth.isAuthenticated.value) return '/login'
  return auth.isPhotographer.value ? '/dashboard/photographer' : '/dashboard/client'
})
</script>

<template>
  <div class="fixed top-2 sm:top-4 mx-auto left-1/2 transform -translate-x-1/2 z-10">
    <UNavigationMenu
      :items="links"
      variant="link"
      color="neutral"
      class="bg-muted/80 backdrop-blur-sm rounded-full px-2 sm:px-4 border border-muted/50 shadow-lg shadow-neutral-950/5"
      :ui="{
        link: 'px-2 py-1',
        linkLeadingIcon: 'hidden'
      }"
    >
      <template #list-trailing>
        <div class="flex items-center gap-1">
          <!-- Show login/register when not authenticated -->
          <template v-if="!auth.isAuthenticated.value">
            <UButton to="/login" label="Login" color="neutral" variant="ghost" size="sm" />
            <UButton to="/register" label="Register" color="primary" variant="ghost" size="sm" />
          </template>

          <!-- Show dashboard/logout when authenticated -->
          <template v-else>
            <UButton
              :to="dashboardUrl"
              :label="auth.isPhotographer.value ? 'Dashboard' : 'My Bookings'"
              color="primary"
              variant="ghost"
              size="sm"
            />
            <UButton
              label="Logout"
              color="neutral"
              variant="ghost"
              size="sm"
              @click="auth.logout()"
            />
          </template>

          <ColorModeButton />
        </div>
      </template>
    </UNavigationMenu>
  </div>
</template>
