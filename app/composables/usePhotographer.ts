import type {
  PhotographerProfile,
  Album,
  Package,
  Booking,
  Review,
  ApiResponse,
  Category
} from '~/types'
import { useApi } from './useApi'

interface ProfileUpdateData {
  bio?: string
  location?: string
  categories?: Category[]
}

interface AlbumCreateData {
  name: string
  category: Category
  description?: string
}

interface PackageCreateData {
  name: string
  description?: string
  price: number
  deliverables: string[]
  hours: number
}

interface BlockedDateData {
  dates: string[]
}

/**
 * Composable for photographer-specific operations.
 * All endpoints require authentication and PHOTOGRAPHER role.
 */
export function usePhotographer() {
  const api = useApi()

  // ============================================
  // Profile Management
  // ============================================

  /**
   * Get the current photographer's profile
   */
  async function getProfile(): Promise<PhotographerProfile | null> {
    try {
      const response = await api.get<ApiResponse<PhotographerProfile>>('/photographer/profile')
      return response.data || null
    } catch (err) {
      console.error('Failed to fetch photographer profile:', err)
      return null
    }
  }

  /**
   * Update the photographer's profile
   */
  async function updateProfile(data: ProfileUpdateData): Promise<PhotographerProfile | null> {
    try {
      const response = await api.put<ApiResponse<PhotographerProfile>>('/photographer/profile', data)
      return response.data || null
    } catch (err) {
      console.error('Failed to update profile:', err)
      return null
    }
  }

  // ============================================
  // Album Management
  // ============================================

  /**
   * Get all albums for the current photographer
   */
  async function getAlbums(): Promise<Album[]> {
    try {
      const response = await api.get<ApiResponse<Album[]>>('/photographer/albums')
      return response.data || []
    } catch (err) {
      console.error('Failed to fetch albums:', err)
      return []
    }
  }

  /**
   * Get a specific album
   */
  async function getAlbum(id: string): Promise<Album | null> {
    try {
      const response = await api.get<ApiResponse<Album>>(`/photographer/albums/${id}`)
      return response.data || null
    } catch (err) {
      console.error('Failed to fetch album:', err)
      return null
    }
  }

  /**
   * Create a new album
   */
  async function createAlbum(data: AlbumCreateData): Promise<Album | null> {
    try {
      const response = await api.post<ApiResponse<Album>>('/photographer/albums', data)
      return response.data || null
    } catch (err) {
      console.error('Failed to create album:', err)
      return null
    }
  }

  /**
   * Update an album
   */
  async function updateAlbum(id: string, data: Partial<AlbumCreateData>): Promise<Album | null> {
    try {
      const response = await api.put<ApiResponse<Album>>(`/photographer/albums/${id}`, data)
      return response.data || null
    } catch (err) {
      console.error('Failed to update album:', err)
      return null
    }
  }

  /**
   * Delete an album
   */
  async function deleteAlbum(id: string): Promise<boolean> {
    try {
      await api.del<ApiResponse<void>>(`/photographer/albums/${id}`)
      return true
    } catch (err) {
      console.error('Failed to delete album:', err)
      return false
    }
  }

  /**
   * Upload images to an album
   */
  async function uploadImages(albumId: string, files: File[]): Promise<Album | null> {
    try {
      const formData = new FormData()
      files.forEach((file) => {
        formData.append('images', file)
      })

      const response = await api.upload<ApiResponse<Album>>(`/photographer/albums/${albumId}/images`, formData)
      return response.data || null
    } catch (err) {
      console.error('Failed to upload images:', err)
      return null
    }
  }

  /**
   * Delete an image from an album
   */
  async function deleteImage(albumId: string, imageId: string): Promise<boolean> {
    try {
      await api.del<ApiResponse<void>>(`/photographer/albums/${albumId}/images/${imageId}`)
      return true
    } catch (err) {
      console.error('Failed to delete image:', err)
      return false
    }
  }

  // ============================================
  // Package Management
  // ============================================

  /**
   * Get all packages for the current photographer
   */
  async function getPackages(): Promise<Package[]> {
    try {
      const response = await api.get<ApiResponse<Package[]>>('/photographer/packages')
      return response.data || []
    } catch (err) {
      console.error('Failed to fetch packages:', err)
      return []
    }
  }

  /**
   * Get a specific package
   */
  async function getPackage(id: string): Promise<Package | null> {
    try {
      const response = await api.get<ApiResponse<Package>>(`/photographer/packages/${id}`)
      return response.data || null
    } catch (err) {
      console.error('Failed to fetch package:', err)
      return null
    }
  }

  /**
   * Create a new package
   */
  async function createPackage(data: PackageCreateData): Promise<Package | null> {
    try {
      const response = await api.post<ApiResponse<Package>>('/photographer/packages', data)
      return response.data || null
    } catch (err) {
      console.error('Failed to create package:', err)
      return null
    }
  }

  /**
   * Update a package
   */
  async function updatePackage(id: string, data: Partial<PackageCreateData>): Promise<Package | null> {
    try {
      const response = await api.put<ApiResponse<Package>>(`/photographer/packages/${id}`, data)
      return response.data || null
    } catch (err) {
      console.error('Failed to update package:', err)
      return null
    }
  }

  /**
   * Delete a package
   */
  async function deletePackage(id: string): Promise<boolean> {
    try {
      await api.del<ApiResponse<void>>(`/photographer/packages/${id}`)
      return true
    } catch (err) {
      console.error('Failed to delete package:', err)
      return false
    }
  }

  // ============================================
  // Calendar / Availability
  // ============================================

  /**
   * Get blocked dates for the photographer
   */
  async function getBlockedDates(): Promise<string[]> {
    try {
      const response = await api.get<ApiResponse<string[]>>('/photographer/calendar')
      return response.data || []
    } catch (err) {
      console.error('Failed to fetch blocked dates:', err)
      return []
    }
  }

  /**
   * Set blocked dates
   */
  async function setBlockedDates(data: BlockedDateData): Promise<boolean> {
    try {
      await api.put<ApiResponse<void>>('/photographer/calendar', data)
      return true
    } catch (err) {
      console.error('Failed to set blocked dates:', err)
      return false
    }
  }

  /**
   * Remove blocked dates
   */
  async function removeBlockedDates(data: BlockedDateData): Promise<boolean> {
    try {
      await api.del<ApiResponse<void>>('/photographer/calendar')
      return true
    } catch (err) {
      console.error('Failed to remove blocked dates:', err)
      return false
    }
  }

  // ============================================
  // Bookings & Reviews
  // ============================================

  /**
   * Get all bookings for the photographer
   */
  async function getPhotographerBookings(): Promise<Booking[]> {
    try {
      const response = await api.get<ApiResponse<Booking[]>>('/photographer/bookings')
      return response.data || []
    } catch (err) {
      console.error('Failed to fetch bookings:', err)
      return []
    }
  }

  /**
   * Get reviews for a photographer (public)
   */
  async function getPhotographerReviews(photographerId: string): Promise<Review[]> {
    try {
      const response = await api.get<ApiResponse<Review[]>>(`/photographer/${photographerId}/reviews`, { auth: false })
      return response.data || []
    } catch (err) {
      console.error('Failed to fetch reviews:', err)
      return []
    }
  }

  return {
    // Profile
    getProfile,
    updateProfile,

    // Albums
    getAlbums,
    getAlbum,
    createAlbum,
    updateAlbum,
    deleteAlbum,
    uploadImages,
    deleteImage,

    // Packages
    getPackages,
    getPackage,
    createPackage,
    updatePackage,
    deletePackage,

    // Calendar
    getBlockedDates,
    setBlockedDates,
    removeBlockedDates,

    // Bookings & Reviews
    getPhotographerBookings,
    getPhotographerReviews
  }
}
