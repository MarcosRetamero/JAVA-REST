import axios from 'axios'

/**
 * Centralized Axios instance — single source of truth for all API calls.
 * Base URL points to Vite proxy (/api → http://localhost:8080/api).
 */
const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

// Response interceptor — uniform error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.errors ||
      error.message ||
      'An unexpected error occurred'
    return Promise.reject(new Error(typeof message === 'object' ? JSON.stringify(message) : message))
  }
)

// ── Task endpoints ──────────────────────────────────────────────────────────

export const taskApi = {
  getAll: ()              => api.get('/tasks').then(r => r.data),
  getById: (id)           => api.get(`/tasks/${id}`).then(r => r.data),
  create: (data)          => api.post('/tasks', data).then(r => r.data),
  update: (id, data)      => api.put(`/tasks/${id}`, data).then(r => r.data),
  remove: (id)            => api.delete(`/tasks/${id}`),
}
