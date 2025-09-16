<template>
  <div class="max-w-md mx-auto bg-white shadow p-6 rounded">
    <h2 class="text-xl font-semibold mb-4">Register</h2>
    <form class="space-y-3" @submit.prevent="onSubmit">
      <input v-model="name" type="text" placeholder="Name" class="w-full border p-2 rounded" />
      <input v-model="email" type="email" placeholder="Email" class="w-full border p-2 rounded" />
      <input v-model="password" type="password" placeholder="Password" class="w-full border p-2 rounded" />
      <input v-model="password_confirmation" type="password" placeholder="Confirm Password" class="w-full border p-2 rounded" />
      <button :disabled="user.loading" class="w-full py-2 rounded bg-green-600 text-white disabled:opacity-50">
        {{ user.loading ? 'Creating...' : 'Register' }}
      </button>
    </form>
    <RouterLink to="/login" class="text-sm text-blue-600 inline-block mt-3">Already have an account?</RouterLink>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useUserStore } from '../stores/user'

const router = useRouter()
const user = useUserStore()

const name = ref(''); const email = ref(''); const password = ref(''); const password_confirmation = ref('')

const onSubmit = async () => {
  await user.register(name.value, email.value, password.value, password_confirmation.value)
  // optional: auto-redirect to login
  router.push('/login')
}
</script>
