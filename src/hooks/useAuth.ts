import { useState } from 'react'

// 认证状态 hook 示例
export function useAuth() {
  const [token] = useState(() => localStorage.getItem('token'))
  const [isAuthenticated, setIsAuthenticated] = useState(!!token)
  const [isLoading] = useState(false)

  const login = (newToken: string) => {
    localStorage.setItem('token', newToken)
    setIsAuthenticated(true)
  }

  const logout = () => {
    localStorage.removeItem('token')
    setIsAuthenticated(false)
  }

  return {
    isAuthenticated,
    isLoading,
    login,
    logout,
  }
}
