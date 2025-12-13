<script setup lang="ts">
import type { RegisterData, UserRole } from '~/types'

const auth = useAuth()
const router = useRouter()

// Role options
const roles = [{
  value: 'CLIENT',
  label: 'I am a Client, hiring for a project'
}, {
  value: 'PHOTOGRAPHER',
  label: 'I am a Photographer, looking for work'
}]

// Handle form submission
async function handleSubmit(data: { email: string; password: string; name: string; role: string }) {
  const registerData: RegisterData = {
    email: data.email,
    password: data.password,
    name: data.name,
    role: data.role as UserRole
  }

  const success = await auth.register(registerData)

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
  title: 'Register - LensConnect',
  description: 'Create a new LensConnect account.'
})
</script>
<template>
  <UPage>
    <UPageHero title="Register" description="Create a new LensConnect account." />
    <UPageSection>
      <UAuthForm
        title="Create an account"
        description="Enter your details to create a new account."
        :providers="providers"
        :fields="[{
          name: 'name',
          type: 'text',
          label: 'Full Name',
          placeholder: 'Enter your full name'
        }, {
          name: 'email',
          type: 'text',
          label: 'Email',
          placeholder: 'Enter your email'
        }, {
          name: 'password',
          label: 'Password',
          type: 'password',
          placeholder: 'Create a password (min 8 chars, include a number)'
        }, {
          name: 'role',
          type: 'select',
          label: 'I am a...',
          options: roles
        }]"
        :submit-button="{ label: auth.isLoading.value ? 'Creating account...' : 'Register', disabled: auth.isLoading.value }"
        @submit="handleSubmit"
      >
        <template #footer>
          <div class="space-y-2">
            <p v-if="auth.error.value" class="text-sm text-error">
              {{ auth.error.value }}
            </p>
            <p>
              Already have an account? <NuxtLink to="/login" class="text-primary">Login</NuxtLink>
            </p>
          </div>
        </template>
      </UAuthForm>
    </UPageSection>
  </UPage>
</template>
