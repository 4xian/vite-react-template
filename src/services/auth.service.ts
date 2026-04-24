import { http } from '@/lib/axios'

export type LoginRequest = {
  email: string
  password: string
}

export type LoginResponse = {
  token: string
  user: {
    id: string
    name: string
    email: string
  }
}

// 登录
export async function login(data: LoginRequest) {
  const response = await http.post<LoginResponse>('/auth/login', data)
  return response.data
}

// 登出
export async function logout() {
  await http.post('/auth/logout')
  localStorage.removeItem('token')
}

// 获取当前用户信息
export async function getCurrentUser() {
  const response = await http.get('/auth/me')
  return response.data
}
