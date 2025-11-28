<template>
  <UPage>
    <UPageHero title="Login" description="Login to your LensConnect account." />
    <UPageSection>
      <UAuthForm
        title="Welcome back"
        description="Enter your credentials to access your account."
        :providers="[]"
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
        :submit-button="{ label: 'Login' }"
      >
        <template #footer>
          Don't have an account? <NuxtLink to="/register" class="text-primary">Register</NuxtLink>
        </template>
      </UAuthForm>
    </UPageSection>
  </UPage>
</template>
