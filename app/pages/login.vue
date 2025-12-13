<script setup lang="ts">
import { useAuth } from '~/composables/useAuth';
import type { LoginCredentials } from '~/types'

const auth = useAuth()
const router = useRouter()

// Form state
const formData = ref<LoginCredentials>({
  email: '',
  password: ''
})

// Handle form submission
async function handleSubmit(data: { email: string; password: string }) {
  formData.value = data as LoginCredentials

  const success = await auth.login(formData.value)

  if (success) {
    // Redirect based on role
    if (auth.isPhotographer.value) {
      router.push('/dashboard/photographer')
    } else {
      router.push('/dashboard/client')
    }
  }
}

// Handle Google OAuth
function handleGoogleLogin() {
  auth.googleLogin()
}

// Define providers for Google OAuth button
const providers = [{
  label: 'Google',
  icon: 'i-simple-icons-google',
  color: 'neutral' as const,
  click: handleGoogleLogin
}]

useSeoMeta({
  title: 'Login - LensConnect',
  description: 'Login to your LensConnect account.'
})
</script>
<template>
  <UPage>
    <UPageHero title="Login" description="Login to your LensConnect account." />
    <UPageSection>
      <UAuthForm
        title="Welcome back"
        description="Enter your credentials to access your account."
        :providers="providers"
        :fields="[{
          name: 'email',
          type: 'text',
          label: 'Email',
          placeholder: 'Enter your email'
        }, {
          name: 'password',
          label: 'Password',
          type: 'password',
          placeholder: 'Enter your password'
        }]"
        :submit-button="{ label: auth.isLoading.value ? 'Logging in...' : 'Login', disabled: auth.isLoading.value }"
        @submit="handleSubmit"
      >
        <template #footer>
          <div class="space-y-2">
            <p v-if="auth.error.value" class="text-sm text-error">
              {{ auth.error.value }}
            </p>
            <p>
              Don't have an account? <NuxtLink to="/register" class="text-primary">Register</NuxtLink>
            </p>
          </div>
        </template>
      </UAuthForm>
    </UPageSection>
  </UPage>
</template>
