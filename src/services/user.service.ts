import { http } from '@/lib/axios'

export type User = {
  id: string
  name: string
  email: string
  role: string
  status: string
  createdAt: string
}

// 获取用户列表
export async function fetchUsers() {
  const response = await http.get<User[]>('/users')
  return response.data
}

// 获取单个用户
export async function fetchUserById(id: string) {
  const response = await http.get<User>(`/users/${id}`)
  return response.data
}
