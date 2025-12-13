// ============================================
// User & Authentication Types
// ============================================

export type UserRole = 'CLIENT' | 'PHOTOGRAPHER'
export type KycStatus = 'PENDING' | 'SUBMITTED' | 'VERIFIED' | 'REJECTED'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  kycStatus?: KycStatus
  googleId?: string
  createdAt: string
  updatedAt: string
}

export interface AuthResponse {
  success: boolean
  message: string
  token: string
  user: User
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  name: string
  role: UserRole
}

export interface GoogleCompleteData {
  googleId: string
  email: string
  name: string
  role: UserRole
}

// ============================================
// Photographer Types
// ============================================

export type Category = 'WEDDING' | 'PREWEDDING' | 'PRODUCT' | 'EVENT' | 'PORTRAIT' | 'CORPORATE'

export interface PhotographerProfile {
  id: string
  userId: string
  bio?: string
  location?: string
  categories: Category[]
  user: User
  albums: Album[]
  packages: Package[]
  averageRating?: number
  totalReviews: number
}

export interface Album {
  id: string
  name: string
  description?: string
  category: Category
  images: AlbumImage[]
  createdAt: string
}

export interface AlbumImage {
  id: string
  url: string
  publicId: string
}

export interface Package {
  id: string
  name: string
  description?: string
  price: number
  deliverables: string[]
  hours: number
  isActive: boolean
}

export interface Review {
  id: string
  rating: number
  comment?: string
  client: {
    id: string
    name: string
    avatar?: string
  }
  createdAt: string
}

// ============================================
// Booking Types
// ============================================

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED' | 'EXPIRED'

export interface Booking {
  id: string
  clientId: string
  photographerId: string
  packageId: string
  eventDate: string
  customRequest?: string
  status: BookingStatus
  totalAmount: number
  holdExpiresAt?: string
  client?: User
  photographer?: PhotographerProfile
  package?: Package
  payment?: Payment
  review?: Review
  createdAt: string
  updatedAt: string
}

export interface BookingInitiateRequest {
  photographerId: string
  packageId: string
  eventDate: string
  customRequest?: string
}

// ============================================
// Payment Types
// ============================================

export type PaymentStatus = 'PENDING' | 'PROCESSING' | 'SUCCEEDED' | 'FAILED' | 'REFUNDED'

export interface Payment {
  id: string
  bookingId: string
  amount: number
  status: PaymentStatus
  stripePaymentIntentId?: string
  createdAt: string
}

export interface PaymentIntent {
  clientSecret: string
  paymentIntentId: string
  amount: number
}

// ============================================
// Discovery & Search Types
// ============================================

export interface SearchFilters {
  location?: string
  category?: Category
  dateAvailable?: string
  minPrice?: number
  maxPrice?: number
  page?: number
  limit?: number
}

export interface FeaturedPhotographer {
  id: string
  name: string
  bio?: string
  location?: string
  avatar?: string
  categories: Category[]
  averageRating?: number
  totalReviews: number
  featuredImage?: string
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface ApiResponse<T> {
  success: boolean
  message?: string
  data?: T
}

export interface AvailabilityCheck {
  available: boolean
  date: string
  reason?: string
}
