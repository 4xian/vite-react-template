import type { ReactNode } from 'react'
import { Navigate } from 'react-router'

interface AuthGuardProps {
  children: ReactNode
  redirectTo?: string
}

// 路由守卫示例组件
// 实际使用时需要接入真实的认证状态管理
export function AuthGuard({ children, redirectTo = '/login' }: AuthGuardProps) {
  // 示例：从 localStorage 读取 token
  const token = localStorage.getItem('token')
  const isAuthenticated = !!token

  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />
  }

  return <>{children}</>
}
