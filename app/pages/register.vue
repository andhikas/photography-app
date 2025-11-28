<script setup lang="ts">
const roles = [{
  key: 'client',
  label: 'I am a Client, hiring for a project'
}, {
  key: 'photographer',
  label: 'I am a Photographer, looking for work'
}]
</script>
<template>
  <UPage>
    <UPageHero title="Register" description="Create a new LensConnect account." />
    <UPageSection>
      <UAuthForm
        title="Create an account"
        description="Enter your details to create a new account."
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
        }, {
          name: 'role',
          type: 'radio',
          label: 'Role',
          items: roles
        }]"
        :submit-button="{ label: 'Register' }"
      >
        <template #footer>
          Already have an account? <NuxtLink to="/login" class="text-primary">Login</NuxtLink>
        </template>
      </UAuthForm>
    </UPageSection>
  </UPage>
</template>
