import { useAuth } from "~/composables/useAuth"

/**
 * Client middleware - requires user to have CLIENT role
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

  // Check if user is a client
  if (!auth.isClient.value) {
    return navigateTo('/')
  }
})
