import type {
  Booking,
  BookingInitiateRequest,
  ApiResponse,
  Review
} from '~/types'
import { useApi } from './useApi'

interface ReviewSubmitData {
  rating: number
  comment?: string
}

/**
 * Composable for booking operations.
 * Requires authentication for all endpoints.
 */
export function useBooking() {
  const api = useApi()

  /**
   * Initiate a booking (creates a 15-minute hold)
   * Requires CLIENT role
   */
  async function initiateBooking(data: BookingInitiateRequest): Promise<Booking | null> {
    try {
      const response = await api.post<ApiResponse<Booking>>('/booking/initiate', data)
      return response.data || null
    } catch (err) {
      console.error('Failed to initiate booking:', err)
      throw err
    }
  }

  /**
   * Get all bookings for the current client
   * Requires CLIENT role
   */
  async function getClientBookings(): Promise<Booking[]> {
    try {
      const response = await api.get<ApiResponse<Booking[]>>('/booking/client/list')
      return response.data || []
    } catch (err) {
      console.error('Failed to fetch client bookings:', err)
      return []
    }
  }

  /**
   * Get a specific booking
   */
  async function getBooking(id: string): Promise<Booking | null> {
    try {
      const response = await api.get<ApiResponse<Booking>>(`/booking/${id}`)
      return response.data || null
    } catch (err) {
      console.error('Failed to fetch booking:', err)
      return null
    }
  }

  /**
   * Cancel a booking
   */
  async function cancelBooking(id: string): Promise<boolean> {
    try {
      await api.post<ApiResponse<void>>(`/booking/${id}/cancel`)
      return true
    } catch (err) {
      console.error('Failed to cancel booking:', err)
      return false
    }
  }

  /**
   * Complete a booking (photographer only)
   * Requires PHOTOGRAPHER role
   */
  async function completeBooking(id: string): Promise<boolean> {
    try {
      await api.post<ApiResponse<void>>(`/booking/${id}/complete`)
      return true
    } catch (err) {
      console.error('Failed to complete booking:', err)
      return false
    }
  }

  /**
   * Submit a review for a completed booking
   * Requires CLIENT role
   */
  async function submitReview(bookingId: string, data: ReviewSubmitData): Promise<Review | null> {
    try {
      const response = await api.post<ApiResponse<Review>>(`/booking/${bookingId}/review`, data)
      return response.data || null
    } catch (err) {
      console.error('Failed to submit review:', err)
      throw err
    }
  }

  return {
    initiateBooking,
    getClientBookings,
    getBooking,
    cancelBooking,
    completeBooking,
    submitReview
  }
}
