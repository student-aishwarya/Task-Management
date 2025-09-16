<template>
  <div class="min-h-screen bg-gray-50">
    <nav class="bg-white shadow mb-6">
      <div class="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
        <RouterLink to="/tasks" class="font-semibold">Tasker</RouterLink>
        <div class="space-x-3">
          <template v-if="user">
            <span class="text-sm text-gray-600">Hi, {{ user.name }}</span>
            <button class="px-3 py-1 rounded bg-gray-200" @click="logout">Logout</button>
          </template>
          <template v-else>
            <RouterLink class="px-3 py-1 rounded bg-blue-600 text-white" to="/login">Login</RouterLink>
            <RouterLink class="px-3 py-1 rounded bg-gray-200" to="/register">Register</RouterLink>
          </template>
        </div>
      </div>
    </nav>
    <main class="max-w-4xl mx-auto px-4">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useUserStore } from './stores/user'

const userStore = useUserStore()
const { user } = storeToRefs(userStore)
const logout = () => userStore.logout()
</script>
