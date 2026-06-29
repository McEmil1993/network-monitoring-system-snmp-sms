import { apiClient } from '@/services/apiClient'
import type { User, UserPayload } from '@/types/global'

type UserResponse = {
  id: number
  employeeId: string
  firstName: string
  lastName: string
  username: string
  email: string
  department: string
  role: string
  status: User['status']
  location: string
  phone: string
  avatarColor: string
  lastLogin: string | null
  createdAt: string
}

function mapUser(user: UserResponse): User {
  return {
    id: user.id,
    employee_id: user.employeeId,
    first_name: user.firstName,
    last_name: user.lastName,
    username: user.username,
    email: user.email,
    department: user.department,
    role: user.role as User['role'],
    status: user.status,
    location: user.location,
    phone: user.phone,
    avatar_color: user.avatarColor,
    last_login: user.lastLogin,
    created_at: user.createdAt,
  }
}

function mapUserPayload(payload: UserPayload) {
  return {
    employeeId: payload.employee_id,
    firstName: payload.first_name,
    lastName: payload.last_name,
    username: payload.username,
    email: payload.email,
    department: payload.department,
    role: payload.role,
    status: payload.status,
    location: payload.location,
    phone: payload.phone,
  }
}

export async function getUsers() {
  const response = await apiClient.get<UserResponse[]>('/users')
  return response.data.map(mapUser)
}

export async function createUser(payload: UserPayload) {
  const response = await apiClient.post<UserResponse>('/users', mapUserPayload(payload))
  return mapUser(response.data)
}

export async function updateUser(userId: number, payload: UserPayload) {
  const response = await apiClient.put<UserResponse>(`/users/${userId}`, mapUserPayload(payload))
  return mapUser(response.data)
}
