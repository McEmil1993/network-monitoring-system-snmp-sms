import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8091/api',
  timeout: 10000,
})

export function getApiErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || error.message || 'API request failed.'
  }

  return error instanceof Error ? error.message : 'Unexpected error.'
}
