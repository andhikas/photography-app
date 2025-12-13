import type { User, AuthResponse, LoginCredentials, RegisterData, GoogleCompleteData, ApiResponse } from '~/types'
import { useApi } from './useApi'

/**
 * Composable for managing authentication state and auth-related API calls.
 * Provides reactive user state and methods for login, register, logout, etc.
 */
export function useAuth() {
  const api = useApi()
  const router = useRouter()

  // Reactive state - shared across all component instances
  const user = useState<User | null>('auth_user', () => null)
  const isLoading = useState<boolean>('auth_loading', () => false)
  const error = useState<string | null>('auth_error', () => null)

  // Computed properties
  const isAuthenticated = computed(() => !!user.value)
  const isClient = computed(() => user.value?.role === 'CLIENT')
  const isPhotographer = computed(() => user.value?.role === 'PHOTOGRAPHER')

  /**
   * Login with email and password
   */
  async function login(credentials: LoginCredentials): Promise<boolean> {
    isLoading.value = true
    error.value = null

    try {
      const response = await api.post<AuthResponse>('/auth/login', credentials, { auth: false })

      if (response.success && response.token) {
        api.setToken(response.token)
        user.value = response.user
        return true
      }

      error.value = response.message || 'Login failed'
      return false
    } catch (err: unknown) {
      const fetchError = err as { data?: { message?: string } }
      error.value = fetchError.data?.message || 'An error occurred during login'
      return false
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Register a new user
   */
  async function register(data: RegisterData): Promise<boolean> {
    isLoading.value = true
    error.value = null

    try {
      const response = await api.post<AuthResponse>('/auth/register', data, { auth: false })

      if (response.success && response.token) {
        api.setToken(response.token)
        user.value = response.user
        return true
      }

      error.value = response.message || 'Registration failed'
      return false
    } catch (err: unknown) {
      const fetchError = err as { data?: { message?: string } }
      error.value = fetchError.data?.message || 'An error occurred during registration'
      return false
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Logout the current user
   */
  function logout(): void {
    api.removeToken()
    user.value = null
    router.push('/login')
  }

  /**
   * Fetch the current user profile
   */
  async function fetchMe(): Promise<boolean> {
    const token = api.getToken()
    if (!token) return false

    isLoading.value = true
    error.value = null

    try {
      const response = await api.get<ApiResponse<User>>('/auth/me')

      if (response.success && response.data) {
        user.value = response.data
        return true
      }

      // Token might be invalid
      api.removeToken()
      user.value = null
      return false
    } catch (err: unknown) {
      api.removeToken()
      user.value = null
      return false
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Initiate Google OAuth login
   * Redirects to backend OAuth endpoint
   */
  function googleLogin(): void {
    const config = useRuntimeConfig()
    const apiBase = config.public.apiBaseUrl as string
    window.location.href = `${apiBase}/auth/google`
  }

  /**
   * Complete Google signup with role selection
   * Called after Google OAuth callback if user is new
   */
  async function completeGoogleSignup(data: GoogleCompleteData): Promise<boolean> {
    isLoading.value = true
    error.value = null

    try {
      const response = await api.post<AuthResponse>('/auth/google/complete', data, { auth: false })

      if (response.success && response.token) {
        api.setToken(response.token)
        user.value = response.user
        return true
      }

      error.value = response.message || 'Google signup completion failed'
      return false
    } catch (err: unknown) {
      const fetchError = err as { data?: { message?: string } }
      error.value = fetchError.data?.message || 'An error occurred'
      return false
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Submit KYC verification (for photographers)
   */
  async function submitKYC(file: File): Promise<boolean> {
    isLoading.value = true
    error.value = null

    try {
      const formData = new FormData()
      formData.append('idDocument', file)

      const response = await api.upload<ApiResponse<User>>('/auth/verify-kyc', formData)

      if (response.success && response.data) {
        user.value = response.data
        return true
      }

      return false
    } catch (err: unknown) {
      const fetchError = err as { data?: { message?: string } }
      error.value = fetchError.data?.message || 'KYC submission failed'
      return false
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Initialize auth state on app mount
   */
  async function initAuth(): Promise<void> {
    if (import.meta.server) return

    const token = api.getToken()
    if (token && !user.value) {
      await fetchMe()
    }
  }

  return {
    // State
    user: readonly(user),
    isLoading: readonly(isLoading),
    error: readonly(error),

    // Computed
    isAuthenticated,
    isClient,
    isPhotographer,

    // Methods
    login,
    register,
    logout,
    fetchMe,
    googleLogin,
    completeGoogleSignup,
    submitKYC,
    initAuth
  }
}
