# LensConnect Frontend - Comprehensive Documentation

> A photography marketplace web application built with Nuxt 3, featuring client/photographer dashboards, booking system, and API integration.

---

## Table of Contents

1. [Overview](#overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Configuration](#configuration)
5. [Core Application Flow](#core-application-flow)
6. [API Integration](#api-integration)
7. [Composables](#composables)
8. [TypeScript Types](#typescript-types)
9. [Middleware (Route Guards)](#middleware-route-guards)
10. [Pages & Routing](#pages--routing)
11. [Components](#components)
12. [Layouts](#layouts)
13. [Content Management](#content-management)
14. [Utilities](#utilities)
15. [Environment Configuration](#environment-configuration)
16. [Development Setup](#development-setup)

---

## Overview

LensConnect is a photography marketplace that connects clients with professional photographers. The frontend provides:

- **User Authentication** – Email/password and Google OAuth login
- **Role-based Access** – Separate experiences for Clients and Photographers
- **Photographer Discovery** – Search and filter photographers by location, category, price
- **Booking System** – 15-minute slot hold with Stripe payment integration
- **Dashboards** – Client booking management and Photographer business management
- **Content Management** – Blog posts and static content via Nuxt Content

---

## Technology Stack

| Technology                                     | Purpose                                    |
| ---------------------------------------------- | ------------------------------------------ |
| **[Nuxt 3](https://nuxt.com/)**                | Vue.js meta-framework with SSR/SSG         |
| **[Vue 3](https://vuejs.org/)**                | Reactive UI framework with Composition API |
| **[@nuxt/ui v4](https://ui.nuxt.com/)**        | Pre-built UI component library             |
| **[@nuxt/content](https://content.nuxt.com/)** | Git-based headless CMS                     |
| **[@nuxt/image](https://image.nuxt.com/)**     | Image optimization                         |
| **[@vueuse/nuxt](https://vueuse.org/)**        | Collection of Vue composition utilities    |
| **[motion-v](https://motion.dev/)**            | Animation library                          |
| **TypeScript**                                 | Static type checking                       |
| **pnpm**                                       | Package manager                            |

### Package Dependencies

```json
{
  "dependencies": {
    "@iconify-json/lucide": "^1.2.75",
    "@iconify-json/simple-icons": "^1.2.60",
    "@nuxt/content": "^3.8.2",
    "@nuxt/image": "^2.0.0",
    "@nuxt/ui": "^4.2.1",
    "@vueuse/nuxt": "^13.9.0",
    "better-sqlite3": "^12.4.6",
    "motion-v": "^1.7.3",
    "nuxt": "^4.2.1",
    "nuxt-og-image": "^5.1.12"
  }
}
```

---

## Project Structure

```
photography-app-frontend/
├── app/
│   ├── app.vue                 # Root application component
│   ├── app.config.ts           # App-level configuration
│   ├── error.vue               # Global error page
│   ├── assets/
│   │   └── css/main.css        # Global styles
│   ├── components/             # Reusable Vue components
│   │   ├── AppHeader.vue       # Navigation header with auth
│   │   ├── AppFooter.vue       # Site footer
│   │   ├── ColorModeButton.vue # Dark/light mode toggle
│   │   ├── PolaroidItem.vue    # Photo display component
│   │   └── landing/            # Landing page components
│   │       ├── Hero.vue
│   │       ├── About.vue
│   │       ├── Blog.vue
│   │       ├── FAQ.vue
│   │       ├── Testimonials.vue
│   │       └── WorkExperience.vue
│   ├── composables/            # Vue composition functions
│   │   ├── useApi.ts           # HTTP client for backend API
│   │   ├── useAuth.ts          # Authentication state & methods
│   │   ├── useBooking.ts       # Booking operations
│   │   ├── useDiscovery.ts     # Search & discovery features
│   │   ├── usePayment.ts       # Stripe payment integration
│   │   └── usePhotographer.ts  # Photographer management
│   ├── layouts/
│   │   └── default.vue         # Default page layout
│   ├── middleware/             # Route guards
│   │   ├── auth.ts             # Authentication check
│   │   ├── client.ts           # CLIENT role requirement
│   │   └── photographer.ts     # PHOTOGRAPHER role requirement
│   ├── pages/                  # File-based routing
│   │   ├── index.vue           # Landing page (/)
│   │   ├── about.vue           # About page
│   │   ├── blog/               # Blog section
│   │   │   ├── index.vue       # Blog listing
│   │   │   └── [...slug].vue   # Dynamic blog posts
│   │   ├── dashboard/
│   │   │   ├── client.vue      # Client dashboard
│   │   │   └── photographer.vue # Photographer dashboard
│   │   ├── discover.vue        # Photographer search
│   │   ├── login.vue           # Login page
│   │   ├── photographers/
│   │   │   └── [stem].vue      # Photographer profiles
│   │   ├── register.vue        # Registration page
│   │   └── speaking.vue        # Speaking engagements
│   ├── types/
│   │   └── index.ts            # TypeScript type definitions
│   └── utils/
│       ├── clipboard.ts        # Clipboard utilities
│       └── links.ts            # Navigation link definitions
├── content/                    # Nuxt Content files
│   ├── index.yml               # Landing page content
│   ├── about.yml               # About page content
│   ├── blog/                   # Blog posts (Markdown)
│   ├── photographers/          # Photographer profiles (YAML)
│   └── projects/               # Project showcases
├── public/                     # Static assets
├── content.config.ts           # Content collections config
├── nuxt.config.ts              # Nuxt configuration
├── package.json                # Dependencies & scripts
└── tsconfig.json               # TypeScript configuration
```

---

## Configuration

### Nuxt Configuration (`nuxt.config.ts`)

```typescript
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      apiBaseUrl:
        process.env.NUXT_PUBLIC_API_BASE_URL || "http://localhost:3000/api",
    },
  },
  modules: [
    "@nuxt/eslint",
    "@nuxt/image",
    "@nuxt/ui",
    "@nuxt/content",
    "@vueuse/nuxt",
    "nuxt-og-image",
    "motion-v/nuxt",
  ],
  css: ["~/assets/css/main.css"],
  compatibilityDate: "2024-11-01",
});
```

### App Configuration (`app/app.config.ts`)

Defines global application settings:

| Key                 | Purpose                             |
| ------------------- | ----------------------------------- |
| `global.picture`    | Default profile images (light/dark) |
| `global.email`      | Contact email                       |
| `ui.colors.primary` | Primary color theme (`blue`)        |
| `ui.colors.neutral` | Neutral color theme                 |
| `ui.pageHero`       | Hero section styling                |
| `footer`            | Footer credits and social links     |

---

## Core Application Flow

### Application Entry Point (`app/app.vue`)

The root component that:

1. **Sets up head metadata** – Charset, viewport, theme-color, favicon
2. **Configures SEO** – Title template, Open Graph images
3. **Loads navigation data** – Queries blog navigation and search indexes
4. **Renders layout structure** – Wraps content in `<UApp>` and `<NuxtLayout>`

```vue
<template>
  <UApp>
    <NuxtLayout>
      <UMain class="relative">
        <NuxtPage />
      </UMain>
    </NuxtLayout>
    <ClientOnly>
      <LazyUContentSearch :files="files" :navigation="navigation" />
    </ClientOnly>
  </UApp>
</template>
```

### Request Flow Diagram

```mermaid
flowchart TD
    A[Browser Request] --> B[app.vue]
    B --> C[NuxtLayout]
    C --> D[default.vue Layout]
    D --> E[AppHeader]
    D --> F[Page Content via slot]
    D --> G[AppFooter]
    F --> H{Route Matching}
    H -->|/| I[pages/index.vue]
    H -->|/discover| J[pages/discover.vue]
    H -->|/login| K[pages/login.vue]
    H -->|/dashboard/client| L[pages/dashboard/client.vue]
    H -->|/dashboard/photographer| M[pages/dashboard/photographer.vue]
```

---

## API Integration

### Backend Connection

The frontend connects to the LensConnect Express.js backend via RESTful API endpoints.

**Base URL Configuration:**

```
NUXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
```

### Authentication Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant LocalStorage

    User->>Frontend: Enter credentials
    Frontend->>Backend: POST /auth/login
    Backend-->>Frontend: { token, user }
    Frontend->>LocalStorage: Store lensconnect_token
    Frontend->>User: Redirect to dashboard

    Note over Frontend,Backend: Subsequent requests
    Frontend->>LocalStorage: Get token
    Frontend->>Backend: Request + Authorization: Bearer token
    Backend-->>Frontend: Protected data
```

### API Endpoints Used

| Endpoint                                   | Method              | Purpose                 | Auth Required      |
| ------------------------------------------ | ------------------- | ----------------------- | ------------------ |
| `/auth/login`                              | POST                | Email/password login    | No                 |
| `/auth/register`                           | POST                | User registration       | No                 |
| `/auth/me`                                 | GET                 | Get current user        | Yes                |
| `/auth/google`                             | GET                 | Google OAuth initiation | No                 |
| `/auth/google/complete`                    | POST                | Complete Google signup  | No                 |
| `/auth/verify-kyc`                         | POST                | Submit KYC document     | Yes                |
| `/discover/featured`                       | GET                 | Featured photographers  | No                 |
| `/discover/photographers`                  | GET                 | Search photographers    | No                 |
| `/discover/photographers/:id`              | GET                 | Photographer profile    | No                 |
| `/discover/photographers/:id/availability` | GET                 | Check availability      | No                 |
| `/discover/categories`                     | GET                 | Category list           | No                 |
| `/photographer/profile`                    | GET/PUT             | Manage profile          | Yes (Photographer) |
| `/photographer/albums`                     | GET/POST            | Manage albums           | Yes (Photographer) |
| `/photographer/albums/:id/images`          | POST/DELETE         | Manage images           | Yes (Photographer) |
| `/photographer/packages`                   | GET/POST/PUT/DELETE | Manage packages         | Yes (Photographer) |
| `/photographer/calendar`                   | GET/PUT/DELETE      | Manage availability     | Yes (Photographer) |
| `/photographer/bookings`                   | GET                 | Get bookings            | Yes (Photographer) |
| `/booking/initiate`                        | POST                | Create booking hold     | Yes (Client)       |
| `/booking/client/list`                     | GET                 | Client's bookings       | Yes (Client)       |
| `/booking/:id`                             | GET                 | Booking details         | Yes                |
| `/booking/:id/cancel`                      | POST                | Cancel booking          | Yes                |
| `/booking/:id/complete`                    | POST                | Complete booking        | Yes (Photographer) |
| `/booking/:id/review`                      | POST                | Submit review           | Yes (Client)       |
| `/payment/create-intent`                   | POST                | Create payment intent   | Yes                |
| `/payment/:bookingId/status`               | GET                 | Payment status          | Yes                |

---

## Composables

Composables are reusable Vue composition functions located in `app/composables/`.

### `useApi()` – HTTP Client

**File:** `app/composables/useApi.ts`

A centralized HTTP client for backend communication with automatic token injection.

#### Methods

| Method        | Signature                                  | Description             |
| ------------- | ------------------------------------------ | ----------------------- |
| `get<T>`      | `(endpoint, options?) → Promise<T>`        | GET request             |
| `post<T>`     | `(endpoint, body?, options?) → Promise<T>` | POST request            |
| `put<T>`      | `(endpoint, body?, options?) → Promise<T>` | PUT request             |
| `del<T>`      | `(endpoint, options?) → Promise<T>`        | DELETE request          |
| `upload<T>`   | `(endpoint, formData) → Promise<T>`        | File upload (multipart) |
| `getToken`    | `() → string \| null`                      | Get stored JWT token    |
| `setToken`    | `(token) → void`                           | Store JWT token         |
| `removeToken` | `() → void`                                | Remove stored token     |

#### Usage Example

```typescript
const api = useApi();

// Public request (no auth)
const photographers = await api.get("/discover/featured", { auth: false });

// Authenticated request (auto-includes token)
const bookings = await api.get("/booking/client/list");

// POST with body
const booking = await api.post("/booking/initiate", {
  photographerId: "abc123",
  packageId: "pkg123",
  eventDate: "2025-01-15",
});
```

---

### `useAuth()` – Authentication

**File:** `app/composables/useAuth.ts`

Manages authentication state and auth-related operations.

#### Reactive State

| Property          | Type                            | Description                |
| ----------------- | ------------------------------- | -------------------------- |
| `user`            | `Readonly<Ref<User \| null>>`   | Current user object        |
| `isLoading`       | `Readonly<Ref<boolean>>`        | Loading state              |
| `error`           | `Readonly<Ref<string \| null>>` | Error message              |
| `isAuthenticated` | `ComputedRef<boolean>`          | Is user logged in          |
| `isClient`        | `ComputedRef<boolean>`          | User has CLIENT role       |
| `isPhotographer`  | `ComputedRef<boolean>`          | User has PHOTOGRAPHER role |

#### Methods

| Method                 | Signature                                            | Description                  |
| ---------------------- | ---------------------------------------------------- | ---------------------------- |
| `login`                | `(credentials: LoginCredentials) → Promise<boolean>` | Email/password login         |
| `register`             | `(data: RegisterData) → Promise<boolean>`            | New user registration        |
| `logout`               | `() → void`                                          | Clear session and redirect   |
| `fetchMe`              | `() → Promise<boolean>`                              | Fetch current user profile   |
| `googleLogin`          | `() → void`                                          | Redirect to Google OAuth     |
| `completeGoogleSignup` | `(data: GoogleCompleteData) → Promise<boolean>`      | Complete Google registration |
| `submitKYC`            | `(file: File) → Promise<boolean>`                    | Upload KYC document          |
| `initAuth`             | `() → Promise<void>`                                 | Initialize auth on app mount |

#### Usage Example

```typescript
const auth = useAuth();
const router = useRouter();

// Check authentication
if (!auth.isAuthenticated.value) {
  router.push("/login");
}

// Login
const success = await auth.login({
  email: "user@example.com",
  password: "password123",
});

if (success) {
  if (auth.isPhotographer.value) {
    router.push("/dashboard/photographer");
  } else {
    router.push("/dashboard/client");
  }
}

// Access user data
console.log(auth.user.value?.name);
```

---

### `useBooking()` – Booking Operations

**File:** `app/composables/useBooking.ts`

Handles all booking-related operations (requires authentication).

#### Methods

| Method              | Signature                                                   | Description                      |
| ------------------- | ----------------------------------------------------------- | -------------------------------- |
| `initiateBooking`   | `(data: BookingInitiateRequest) → Promise<Booking \| null>` | Create 15-min booking hold       |
| `getClientBookings` | `() → Promise<Booking[]>`                                   | Get client's bookings            |
| `getBooking`        | `(id: string) → Promise<Booking \| null>`                   | Get specific booking             |
| `cancelBooking`     | `(id: string) → Promise<boolean>`                           | Cancel a booking                 |
| `completeBooking`   | `(id: string) → Promise<boolean>`                           | Mark as completed (photographer) |
| `submitReview`      | `(bookingId, data) → Promise<Review \| null>`               | Submit booking review            |

#### 15-Minute Hold System

When a client initiates a booking:

1. **Hold Creation** – Slot is reserved for 15 minutes
2. **Payment Window** – Client must pay within hold period
3. **Auto-Expiration** – Unpaid holds expire and release the slot
4. **Confirmation** – Successful payment confirms the booking

---

### `useDiscovery()` – Search & Discovery

**File:** `app/composables/useDiscovery.ts`

Public endpoints for searching and discovering photographers.

#### Methods

| Method                | Signature                                                | Description                     |
| --------------------- | -------------------------------------------------------- | ------------------------------- |
| `getFeatured`         | `() → Promise<FeaturedPhotographer[]>`                   | Homepage featured photographers |
| `searchPhotographers` | `(filters?: SearchFilters) → Promise<PaginatedResponse>` | Search with filters             |
| `getPhotographer`     | `(id: string) → Promise<PhotographerProfile \| null>`    | Get public profile              |
| `checkAvailability`   | `(photographerId, date) → Promise<AvailabilityCheck>`    | Check date availability         |
| `getCategories`       | `() → Promise<Category[]>`                               | Get category list               |

#### Search Filters

```typescript
interface SearchFilters {
  location?: string; // City or region
  category?: Category; // Photography type
  dateAvailable?: string; // ISO date string
  minPrice?: number; // Minimum package price
  maxPrice?: number; // Maximum package price
  page?: number; // Pagination
  limit?: number; // Results per page
}
```

---

### `usePayment()` – Stripe Integration

**File:** `app/composables/usePayment.ts`

Integrates with Stripe for secure payment processing.

#### Methods

| Method                   | Signature                                                      | Description                  |
| ------------------------ | -------------------------------------------------------------- | ---------------------------- |
| `createPaymentIntent`    | `(bookingId: string) → Promise<PaymentIntent \| null>`         | Create Stripe payment intent |
| `getPaymentStatus`       | `(bookingId: string) → Promise<PaymentStatusResponse \| null>` | Check payment status         |
| `simulatePaymentSuccess` | `(bookingId: string) → Promise<boolean>`                       | Dev-only payment simulation  |

#### Payment Flow

```mermaid
sequenceDiagram
    participant Client
    participant Frontend
    participant Backend
    participant Stripe

    Client->>Frontend: Initiate booking
    Frontend->>Backend: POST /booking/initiate
    Backend-->>Frontend: Booking with holdExpiresAt

    Client->>Frontend: Proceed to payment
    Frontend->>Backend: POST /payment/create-intent
    Backend->>Stripe: Create PaymentIntent
    Stripe-->>Backend: clientSecret
    Backend-->>Frontend: { clientSecret, amount }

    Frontend->>Stripe: Stripe.js confirmPayment
    Stripe-->>Frontend: Payment result
    Frontend->>Backend: Payment webhook confirmation
    Backend-->>Frontend: Booking confirmed
```

---

### `usePhotographer()` – Photographer Management

**File:** `app/composables/usePhotographer.ts`

Comprehensive management for photographer accounts.

#### Profile Management

| Method          | Signature                                                          | Description                      |
| --------------- | ------------------------------------------------------------------ | -------------------------------- |
| `getProfile`    | `() → Promise<PhotographerProfile \| null>`                        | Get own profile                  |
| `updateProfile` | `(data: ProfileUpdateData) → Promise<PhotographerProfile \| null>` | Update bio, location, categories |

#### Album Management

| Method         | Signature                                           | Description             |
| -------------- | --------------------------------------------------- | ----------------------- |
| `getAlbums`    | `() → Promise<Album[]>`                             | List all albums         |
| `getAlbum`     | `(id: string) → Promise<Album \| null>`             | Get single album        |
| `createAlbum`  | `(data: AlbumCreateData) → Promise<Album \| null>`  | Create new album        |
| `updateAlbum`  | `(id, data) → Promise<Album \| null>`               | Update album            |
| `deleteAlbum`  | `(id: string) → Promise<boolean>`                   | Delete album            |
| `uploadImages` | `(albumId, files: File[]) → Promise<Album \| null>` | Upload images to album  |
| `deleteImage`  | `(albumId, imageId) → Promise<boolean>`             | Remove image from album |

#### Package Management

| Method          | Signature                                              | Description        |
| --------------- | ------------------------------------------------------ | ------------------ |
| `getPackages`   | `() → Promise<Package[]>`                              | List all packages  |
| `getPackage`    | `(id: string) → Promise<Package \| null>`              | Get single package |
| `createPackage` | `(data: PackageCreateData) → Promise<Package \| null>` | Create new package |
| `updatePackage` | `(id, data) → Promise<Package \| null>`                | Update package     |
| `deletePackage` | `(id: string) → Promise<boolean>`                      | Delete package     |

#### Calendar Management

| Method               | Signature                                        | Description           |
| -------------------- | ------------------------------------------------ | --------------------- |
| `getBlockedDates`    | `() → Promise<string[]>`                         | Get unavailable dates |
| `setBlockedDates`    | `(data: { dates: string[] }) → Promise<boolean>` | Block dates           |
| `removeBlockedDates` | `(data) → Promise<boolean>`                      | Unblock dates         |

#### Bookings & Reviews

| Method                    | Signature                              | Description          |
| ------------------------- | -------------------------------------- | -------------------- |
| `getPhotographerBookings` | `() → Promise<Booking[]>`              | Get all bookings     |
| `getPhotographerReviews`  | `(photographerId) → Promise<Review[]>` | Get reviews (public) |

---

## TypeScript Types

**File:** `app/types/index.ts`

### User & Authentication

```typescript
type UserRole = "CLIENT" | "PHOTOGRAPHER";
type KycStatus = "PENDING" | "SUBMITTED" | "VERIFIED" | "REJECTED";

interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  kycStatus?: KycStatus;
  googleId?: string;
  createdAt: string;
  updatedAt: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: User;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterData {
  email: string;
  password: string;
  name: string;
  role: UserRole;
}

interface GoogleCompleteData {
  googleId: string;
  email: string;
  name: string;
  role: UserRole;
}
```

### Photographer

```typescript
type Category =
  | "WEDDING"
  | "PREWEDDING"
  | "PRODUCT"
  | "EVENT"
  | "PORTRAIT"
  | "CORPORATE";

interface PhotographerProfile {
  id: string;
  userId: string;
  bio?: string;
  location?: string;
  categories: Category[];
  user: User;
  albums: Album[];
  packages: Package[];
  averageRating?: number;
  totalReviews: number;
}

interface Album {
  id: string;
  name: string;
  description?: string;
  category: Category;
  images: AlbumImage[];
  createdAt: string;
}

interface AlbumImage {
  id: string;
  url: string;
  publicId: string;
}

interface Package {
  id: string;
  name: string;
  description?: string;
  price: number;
  deliverables: string[];
  hours: number;
  isActive: boolean;
}

interface Review {
  id: string;
  rating: number;
  comment?: string;
  client: {
    id: string;
    name: string;
    avatar?: string;
  };
  createdAt: string;
}
```

### Booking & Payment

```typescript
type BookingStatus =
  | "PENDING"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "EXPIRED";
type PaymentStatus =
  | "PENDING"
  | "PROCESSING"
  | "SUCCEEDED"
  | "FAILED"
  | "REFUNDED";

interface Booking {
  id: string;
  clientId: string;
  photographerId: string;
  packageId: string;
  eventDate: string;
  customRequest?: string;
  status: BookingStatus;
  totalAmount: number;
  holdExpiresAt?: string;
  client?: User;
  photographer?: PhotographerProfile;
  package?: Package;
  payment?: Payment;
  review?: Review;
  createdAt: string;
  updatedAt: string;
}

interface BookingInitiateRequest {
  photographerId: string;
  packageId: string;
  eventDate: string;
  customRequest?: string;
}

interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  status: PaymentStatus;
  stripePaymentIntentId?: string;
  createdAt: string;
}

interface PaymentIntent {
  clientSecret: string;
  paymentIntentId: string;
  amount: number;
}
```

### Discovery & Search

```typescript
interface SearchFilters {
  location?: string;
  category?: Category;
  dateAvailable?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}

interface FeaturedPhotographer {
  id: string;
  name: string;
  bio?: string;
  location?: string;
  avatar?: string;
  categories: Category[];
  averageRating?: number;
  totalReviews: number;
  featuredImage?: string;
}

interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}

interface AvailabilityCheck {
  available: boolean;
  date: string;
  reason?: string;
}
```

---

## Middleware (Route Guards)

Middleware functions protect routes and enforce access control.

### `auth.ts` – Authentication Required

**File:** `app/middleware/auth.ts`

Protects routes that require any authenticated user.

| Check                      | Action                            |
| -------------------------- | --------------------------------- |
| No token in localStorage   | Redirect to `/login`              |
| Token exists, no user data | Fetch user via `fetchMe()`        |
| `fetchMe()` fails          | Clear token, redirect to `/login` |

**Usage in pages:**

```typescript
definePageMeta({
  middleware: ["auth"],
});
```

### `client.ts` – Client Role Required

**File:** `app/middleware/client.ts`

Requires user to have `CLIENT` role. Must be used after `auth` middleware.

**Usage:**

```typescript
definePageMeta({
  middleware: ["auth", "client"],
});
```

### `photographer.ts` – Photographer Role Required

**File:** `app/middleware/photographer.ts`

Requires user to have `PHOTOGRAPHER` role. Must be used after `auth` middleware.

**Usage:**

```typescript
definePageMeta({
  middleware: ["auth", "photographer"],
});
```

---

## Pages & Routing

Nuxt uses file-based routing. The `app/pages/` directory structure maps to URL routes.

### Route Map

| Route                     | File                         | Access              | Description            |
| ------------------------- | ---------------------------- | ------------------- | ---------------------- |
| `/`                       | `index.vue`                  | Public              | Landing page           |
| `/about`                  | `about.vue`                  | Public              | About page             |
| `/blog`                   | `blog/index.vue`             | Public              | Blog listing           |
| `/blog/:slug`             | `blog/[...slug].vue`         | Public              | Blog post              |
| `/discover`               | `discover.vue`               | Public              | Photographer search    |
| `/photographers/:stem`    | `photographers/[stem].vue`   | Public              | Photographer profile   |
| `/speaking`               | `speaking.vue`               | Public              | Speaking page          |
| `/login`                  | `login.vue`                  | Public              | Login form             |
| `/register`               | `register.vue`               | Public              | Registration form      |
| `/dashboard/client`       | `dashboard/client.vue`       | Auth + Client       | Client dashboard       |
| `/dashboard/photographer` | `dashboard/photographer.vue` | Auth + Photographer | Photographer dashboard |

### Page Details

#### `/login` – Login Page

- Email/password form using `UAuthForm`
- Google OAuth button
- Redirects to appropriate dashboard on success
- Shows error messages

#### `/register` – Registration Page

- Full registration form with role selection
- Options: CLIENT or PHOTOGRAPHER
- Google OAuth alternative
- Automatic redirect post-registration

#### `/discover` – Photographer Discovery

Features:

- **Search filters**: Location, category, min/max price
- **API Integration**: Fetches from `/discover/photographers`
- **Content Fallback**: Uses Nuxt Content if API fails
- **Loading States**: Skeleton loaders
- **Empty States**: Helpful messaging

#### `/dashboard/client` – Client Dashboard

Protected by: `auth` + `client` middleware

Features:

- Welcome message with user name
- Quick action cards (Find Photographers, My Bookings, Profile)
- Booking list with status badges
- Status colors: CONFIRMED(green), PENDING(yellow), COMPLETED(blue), CANCELLED(red)

#### `/dashboard/photographer` – Photographer Dashboard

Protected by: `auth` + `photographer` middleware

Features:

- Stats overview (Total, Confirmed, Completed bookings, Packages, Albums)
- Business management cards (Profile, Packages, Portfolio)
- Recent bookings list
- KYC verification status alerts

---

## Components

### Layout Components

#### `AppHeader.vue`

**File:** `app/components/AppHeader.vue`

Floating navigation header with:

- Navigation menu from `navLinks`
- Conditional auth buttons (Login/Register or Dashboard/Logout)
- Dark/light mode toggle
- Glassmorphism styling

```vue
<template>
  <div class="fixed top-2 mx-auto left-1/2 transform -translate-x-1/2 z-10">
    <UNavigationMenu
      :items="links"
      class="bg-muted/80 backdrop-blur-sm rounded-full"
    >
      <template #list-trailing>
        <!-- Auth buttons -->
      </template>
    </UNavigationMenu>
  </div>
</template>
```

#### `AppFooter.vue`

Site footer with credits and social links.

#### `ColorModeButton.vue`

Toggle button for dark/light color mode.

### Landing Page Components (`landing/`)

| Component            | Purpose                                                      |
| -------------------- | ------------------------------------------------------------ |
| `Hero.vue`           | Main hero section with title, description, and image marquee |
| `About.vue`          | About section with skills and experience                     |
| `Blog.vue`           | Featured blog posts grid                                     |
| `FAQ.vue`            | Frequently asked questions accordion                         |
| `Testimonials.vue`   | Customer testimonials carousel                               |
| `WorkExperience.vue` | Work history timeline                                        |

### Utility Components

#### `PolaroidItem.vue`

Displays images in a polaroid-style frame with rotation animation.

---

## Layouts

### `default.vue`

**File:** `app/layouts/default.vue`

```vue
<template>
  <div>
    <UContainer class="sm:border-x border-default pt-10">
      <AppHeader :links="navLinks" />
      <slot />
      <AppFooter />
    </UContainer>
  </div>
</template>
```

Applied to all pages by default. Provides:

- Centered container with border styling
- Header navigation
- Footer
- Slot for page content

---

## Content Management

Uses `@nuxt/content` for static content management.

### Content Structure

```
content/
├── index.yml          # Landing page data
├── about.yml          # About page content
├── blog.yml           # Blog section config
├── blog/              # Blog posts (Markdown)
│   └── *.md
├── photographers/     # Photographer profiles
│   └── *.yml
├── projects/          # Project showcases
│   └── *.yml
└── speaking.yml       # Speaking engagements
```

### Content Collections (`content.config.ts`)

Collections are defined for type-safe content querying:

- `index` – Landing page content
- `about` – About page content
- `blog` – Blog posts
- `photographers` – Photographer profiles (fallback data)
- `projects` – Project showcases
- `speaking` – Speaking engagements

### Querying Content

```typescript
// Get single content item
const { data } = await useAsyncData("index", () => {
  return queryCollection("index").first();
});

// Get all items in a collection
const { data } = await useAsyncData("photographers", () => {
  return queryCollection("photographers").all();
});

// Query by path
const { data } = await useAsyncData(route.path, () => {
  return queryCollection("photographers").path(route.path).first();
});
```

---

## Utilities

### Navigation Links (`utils/links.ts`)

```typescript
export const navLinks: NavigationMenuItem[] = [
  { label: "Home", icon: "i-lucide-home", to: "/" },
  { label: "Discover", icon: "i-lucide-search", to: "/discover" },
  { label: "Blog", icon: "i-lucide-file-text", to: "/blog" },
  { label: "Speaking", icon: "i-lucide-mic", to: "/speaking" },
  { label: "About", icon: "i-lucide-user", to: "/about" },
];
```

### Clipboard Utility (`utils/clipboard.ts`)

```typescript
export function copyToClipboard(
  toCopy: string,
  message: string = "Copied to clipboard",
) {
  const toast = useToast();
  navigator.clipboard.writeText(toCopy).then(() => {
    toast.add({
      title: message,
      color: "success",
      icon: "i-lucide-check-circle",
    });
  });
}
```

---

## Environment Configuration

### Required Environment Variables

Create a `.env` file based on `.env.example`:

```bash
# Public URL for OG images (production)
NUXT_PUBLIC_SITE_URL=https://your-domain.com

# API Base URL for backend services
NUXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
```

### Runtime Config Access

```typescript
const config = useRuntimeConfig();
const apiBaseUrl = config.public.apiBaseUrl;
```

---

## Development Setup

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd photography-app-frontend

# Install dependencies
pnpm install

# Copy environment file
cp .env.example .env

# Configure API URL in .env
# NUXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
```

### Scripts

| Command          | Description              |
| ---------------- | ------------------------ |
| `pnpm dev`       | Start development server |
| `pnpm build`     | Build for production     |
| `pnpm preview`   | Preview production build |
| `pnpm start`     | Start production server  |
| `pnpm lint`      | Run ESLint               |
| `pnpm lint:fix`  | Fix ESLint issues        |
| `pnpm typecheck` | TypeScript type checking |

### Development Workflow

1. **Start backend** – Ensure LensConnect backend is running on port 3000
2. **Start frontend** – Run `pnpm dev` (default: http://localhost:3001)
3. **Authentication** – Register/login to access protected features
4. **Testing** – Use Stripe test cards for payment testing

### Backend Integration Requirements

The frontend expects the following backend features:

- JWT authentication with `Authorization: Bearer <token>` header
- User roles: `CLIENT` and `PHOTOGRAPHER`
- RESTful API at `/api/*` endpoints
- Stripe integration for payments
- Cloudinary integration for image uploads
- Google OAuth support

---

## Additional Notes

### State Management

The application uses Vue's Composition API with `useState` for global reactive state:

```typescript
// Shared state across components
const user = useState<User | null>("auth_user", () => null);
const isLoading = useState<boolean>("auth_loading", () => false);
```

### Error Handling

- API errors are caught in composables and logged to console
- User-facing error messages are set in reactive state
- Global error page (`app/error.vue`) handles fatal errors

### SEO

Each page sets metadata using `useSeoMeta`:

```typescript
useSeoMeta({
  title: "Page Title",
  description: "Page description",
  ogTitle: "Page Title",
  ogDescription: "Page description",
});
```

### Icons

Icons use Iconify with `@iconify-json/lucide` and `@iconify-json/simple-icons`:

```vue
<UButton icon="i-lucide-search" />
<UButton icon="i-simple-icons-google" />
```

---

## License

This project is private and proprietary.

---

_Documentation last updated: December 2024_
