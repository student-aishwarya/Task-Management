import { defineStore } from 'pinia'
import api from '../utils/axios'
import { alertError, toast } from '../utils/notify'

export type Task = {
  id: number
  title: string
  completed: boolean
  user_id: number
  created_at: string
  updated_at: string
}

export const useTaskStore = defineStore('tasks', {
  state: () => ({
    items: [] as Task[],
    loading: false,
    filter: '' as '' | 'completed' | 'pending',
  }),
  getters: {
    tasks: (s) => s.items,
  },
  actions: {
    async fetchTasks(filter: '' | 'completed' | 'pending' = '') {
      try {
        this.loading = true
        this.filter = filter
        const url = filter ? `/tasks?status=${filter}` : '/tasks'
        const res = await api.get(url)
        this.items = res.data
      } catch (e) {
        alertError('Failed to load tasks')
      } finally { this.loading = false }
    },

    async addTask(title: string) {
      if (!title.trim()) return alertError('Validation', 'Title is required')
      try {
        await api.post('/tasks', { title })
        toast.fire({ icon: 'success', title: 'Task created' })
        await this.fetchTasks(this.filter)
      } catch { alertError('Failed to create task') }
    },

    async updateTask(id: number, title: string) {
      if (!title.trim()) return alertError('Validation', 'Title is required')
      try {
        await api.put(`/tasks/${id}`, { title })
        toast.fire({ icon: 'success', title: 'Task updated' })
        await this.fetchTasks(this.filter)
      } catch { alertError('Failed to update task') }
    },

    async toggleTask(id: number) {
      try {
        await api.patch(`/tasks/${id}/toggle`)
        await this.fetchTasks(this.filter)
      } catch { alertError('Failed to toggle task') }
    },

    async deleteTask(id: number) {
      try {
        await api.delete(`/tasks/${id}`)
        toast.fire({ icon: 'success', title: 'Task deleted' })
        await this.fetchTasks(this.filter)
      } catch { alertError('Failed to delete task') }
    },
  },
})
