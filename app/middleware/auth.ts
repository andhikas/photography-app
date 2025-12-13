import { useApi } from "~/composables/useApi"
import { useAuth } from "~/composables/useAuth"

/**
 * Auth middleware - protects routes that require authentication
 * Redirects to /login if user is not authenticated
 */
export default defineNuxtRouteMiddleware(async (to) => {
  // Skip on server-side (let client handle auth check)
  if (import.meta.server) return

  const auth = useAuth()
  const api = useApi()

  // Check if we have a token
  const token = api.getToken()

  if (!token) {
    return navigateTo('/login')
  }

  // If we have a token but no user data, fetch it
  if (!auth.user.value) {
    const success = await auth.fetchMe()
    if (!success) {
      return navigateTo('/login')
    }
  }
})
