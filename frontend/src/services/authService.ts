import type { AuthUser } from '@/types/global'
import { apiClient } from '@/services/apiClient'

type LoginResponse = {
  id: number
  username: string
  firstName: string
  lastName: string
  role: string
  phone: string
  avatarColor: string
}

function mapAuthUser(user: LoginResponse): AuthUser {
  return {
    id: user.id,
    username: user.username,
    first_name: user.firstName,
    last_name: user.lastName,
    role: user.role,
    phone: user.phone,
    avatar_color: user.avatarColor,
  }
}

export async function loginUser(username: string, password: string): Promise<AuthUser> {
  const response = await apiClient.post<LoginResponse>('/auth/login', {
    username,
    password,
  })

  return mapAuthUser(response.data)
}
