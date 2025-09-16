<template>
  <div class="max-w-md mx-auto bg-white shadow p-6 rounded">
    <h2 class="text-xl font-semibold mb-4">Login</h2>
    <form class="space-y-3" @submit.prevent="onSubmit">
      <input v-model="email" type="email" placeholder="Email" class="w-full border p-2 rounded" />
      <input v-model="password" type="password" placeholder="Password" class="w-full border p-2 rounded" />
      <button :disabled="user.loading" class="w-full py-2 rounded bg-blue-600 text-white disabled:opacity-50">
        {{ user.loading ? 'Signing in...' : 'Login' }}
      </button>
    </form>
    <RouterLink to="/register" class="text-sm text-blue-600 inline-block mt-3">Need an account?</RouterLink>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useUserStore } from '../stores/user'

const router = useRouter()
const user = useUserStore()

const email = ref('')
const password = ref('')

const onSubmit = async () => {
  await user.login(email.value, password.value)
  if (user.user) router.push('/tasks')
}
</script>
