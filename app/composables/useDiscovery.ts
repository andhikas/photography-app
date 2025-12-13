import type {
  FeaturedPhotographer,
  PhotographerProfile,
  SearchFilters,
  PaginatedResponse,
  ApiResponse,
  AvailabilityCheck,
  Category
} from '~/types'
import { useApi } from './useApi'

/**
 * Composable for discovery and search functionality.
 * All endpoints are public (no auth required).
 */
export function useDiscovery() {
  const api = useApi()

  /**
   * Get featured photographers for homepage
   */
  async function getFeatured(): Promise<FeaturedPhotographer[]> {
    try {
      const response = await api.get<ApiResponse<FeaturedPhotographer[]>>('/discover/featured', { auth: false })
      return response.data || []
    } catch (err) {
      console.error('Failed to fetch featured photographers:', err)
      return []
    }
  }

  /**
   * Search photographers with filters
   */
  async function searchPhotographers(filters?: SearchFilters): Promise<PaginatedResponse<FeaturedPhotographer>> {
    try {
      const params = new URLSearchParams()

      if (filters?.location) params.append('location', filters.location)
      if (filters?.category) params.append('category', filters.category)
      if (filters?.dateAvailable) params.append('dateAvailable', filters.dateAvailable)
      if (filters?.minPrice) params.append('minPrice', filters.minPrice.toString())
      if (filters?.maxPrice) params.append('maxPrice', filters.maxPrice.toString())
      if (filters?.page) params.append('page', filters.page.toString())
      if (filters?.limit) params.append('limit', filters.limit.toString())

      const query = params.toString()
      const endpoint = `/discover/photographers${query ? `?${query}` : ''}`

      const response = await api.get<PaginatedResponse<FeaturedPhotographer>>(endpoint, { auth: false })
      return response
    } catch (err) {
      console.error('Failed to search photographers:', err)
      return {
        success: false,
        data: [],
        pagination: { page: 1, limit: 10, total: 0, totalPages: 0 }
      }
    }
  }

  /**
   * Get a single photographer's public profile
   */
  async function getPhotographer(id: string): Promise<PhotographerProfile | null> {
    try {
      const response = await api.get<ApiResponse<PhotographerProfile>>(`/discover/photographers/${id}`, { auth: false })
      return response.data || null
    } catch (err) {
      console.error('Failed to fetch photographer:', err)
      return null
    }
  }

  /**
   * Check availability for a specific date
   */
  async function checkAvailability(photographerId: string, date: string): Promise<AvailabilityCheck> {
    try {
      const response = await api.get<ApiResponse<AvailabilityCheck>>(
        `/discover/photographers/${photographerId}/availability?date=${date}`,
        { auth: false }
      )
      return response.data || { available: false, date, reason: 'Unable to check availability' }
    } catch (err) {
      console.error('Failed to check availability:', err)
      return { available: false, date, reason: 'Unable to check availability' }
    }
  }

  /**
   * Get list of photography categories
   */
  async function getCategories(): Promise<Category[]> {
    try {
      const response = await api.get<ApiResponse<Category[]>>('/discover/categories', { auth: false })
      return response.data || []
    } catch (err) {
      console.error('Failed to fetch categories:', err)
      return ['WEDDING', 'PREWEDDING', 'PRODUCT', 'EVENT', 'PORTRAIT', 'CORPORATE']
    }
  }

  return {
    getFeatured,
    searchPhotographers,
    getPhotographer,
    checkAvailability,
    getCategories
  }
}
