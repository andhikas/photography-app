import type {
  PaymentIntent,
  PaymentStatus,
  ApiResponse
} from '~/types'
import { useApi } from './useApi'

interface PaymentStatusResponse {
  status: PaymentStatus
  booking: {
    id: string
    status: string
  }
}

/**
 * Composable for payment operations.
 * Integrates with Stripe for secure payments.
 */
export function usePayment() {
  const api = useApi()

  /**
   * Create a Stripe payment intent for a booking
   * Returns client secret for Stripe.js
   */
  async function createPaymentIntent(bookingId: string): Promise<PaymentIntent | null> {
    try {
      const response = await api.post<ApiResponse<PaymentIntent>>('/payment/create-intent', { bookingId })
      return response.data || null
    } catch (err) {
      console.error('Failed to create payment intent:', err)
      throw err
    }
  }

  /**
   * Get the payment status for a booking
   */
  async function getPaymentStatus(bookingId: string): Promise<PaymentStatusResponse | null> {
    try {
      const response = await api.get<ApiResponse<PaymentStatusResponse>>(`/payment/${bookingId}/status`)
      return response.data || null
    } catch (err) {
      console.error('Failed to get payment status:', err)
      return null
    }
  }

  /**
   * Simulate a successful payment (development only)
   * DO NOT use in production
   */
  async function simulatePaymentSuccess(bookingId: string): Promise<boolean> {
    try {
      await api.post<ApiResponse<void>>('/payment/simulate-success', { bookingId })
      return true
    } catch (err) {
      console.error('Failed to simulate payment:', err)
      return false
    }
  }

  return {
    createPaymentIntent,
    getPaymentStatus,
    simulatePaymentSuccess
  }
}
