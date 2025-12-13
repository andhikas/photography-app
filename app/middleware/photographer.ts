import { useAuth } from "~/composables/useAuth"

/**
 * Photographer middleware - requires user to have PHOTOGRAPHER role
 * Must be used after auth middleware
 */
export default defineNuxtRouteMiddleware(async () => {
  // Skip on server-side
  if (import.meta.server) return

  const auth = useAuth()

  // Wait for user to be loaded if needed
  if (!auth.user.value) {
    await auth.fetchMe()
  }

  // Check if user is a photographer
  if (!auth.isPhotographer.value) {
    return navigateTo('/')
  }
})
