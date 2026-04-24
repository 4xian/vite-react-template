import { useTitle } from 'ahooks'
import { LoginForm } from './components/LoginForm'

export default function LoginPage() {
  useTitle(`Login | ${import.meta.env.VITE_APP_NAME}`)

  return (
    <div className="flex min-h-screen items-center justify-center py-12">
      <div className="w-full max-w-md space-y-6 rounded-2xl border bg-card p-6 shadow-sm">
        <h1 className="text-2xl font-bold">登录</h1>
        <p className="text-muted-foreground text-sm">登录示例页面，表单按页面目录共置管理</p>
        <LoginForm />
      </div>
    </div>
  )
}
