import type { ApiResponse } from '~/types'

/**
 * Composable for making API requests to the LensConnect backend.
 * Automatically handles authentication token injection and error responses.
 */
export function useApi() {
  const config = useRuntimeConfig()
  const baseUrl = config.public.apiBaseUrl as string

  /**
   * Get the stored authentication token (client-side only)
   */
  function getToken(): string | null {
    if (import.meta.server) return null
    return localStorage.getItem('lensconnect_token')
  }

  /**
   * Set the authentication token
   */
  function setToken(token: string): void {
    if (import.meta.server) return
    localStorage.setItem('lensconnect_token', token)
  }

  /**
   * Remove the authentication token
   */
  function removeToken(): void {
    if (import.meta.server) return
    localStorage.removeItem('lensconnect_token')
  }

  /**
   * Build request headers with optional authentication
   */
  function buildHeaders(includeAuth: boolean = true): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json'
    }

    if (includeAuth) {
      const token = getToken()
      if (token) {
        headers['Authorization'] = `Bearer ${token}`
      }
    }

    return headers
  }

  /**
   * Make a GET request
   */
  async function get<T>(endpoint: string, options?: { auth?: boolean }): Promise<T> {
    const response = await $fetch<T>(`${baseUrl}${endpoint}`, {
      method: 'GET',
      headers: buildHeaders(options?.auth ?? true)
    })
    return response
  }

  /**
   * Make a POST request
   */
  async function post<T>(endpoint: string, body?: unknown, options?: { auth?: boolean }): Promise<T> {
    const response = await $fetch<T>(`${baseUrl}${endpoint}`, {
      method: 'POST',
      headers: buildHeaders(options?.auth ?? true),
      body: body ? JSON.stringify(body) : undefined
    })
    return response
  }

  /**
   * Make a PUT request
   */
  async function put<T>(endpoint: string, body?: unknown, options?: { auth?: boolean }): Promise<T> {
    const response = await $fetch<T>(`${baseUrl}${endpoint}`, {
      method: 'PUT',
      headers: buildHeaders(options?.auth ?? true),
      body: body ? JSON.stringify(body) : undefined
    })
    return response
  }

  /**
   * Make a DELETE request
   */
  async function del<T>(endpoint: string, options?: { auth?: boolean }): Promise<T> {
    const response = await $fetch<T>(`${baseUrl}${endpoint}`, {
      method: 'DELETE',
      headers: buildHeaders(options?.auth ?? true)
    })
    return response
  }

  /**
   * Upload files with multipart/form-data
   */
  async function upload<T>(endpoint: string, formData: FormData): Promise<T> {
    const token = getToken()
    const headers: HeadersInit = {}

    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    const response = await $fetch<T>(`${baseUrl}${endpoint}`, {
      method: 'POST',
      headers,
      body: formData
    })
    return response
  }

  return {
    get,
    post,
    put,
    del,
    upload,
    getToken,
    setToken,
    removeToken,
    baseUrl
  }
}
