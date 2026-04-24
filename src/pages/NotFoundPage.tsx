import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center space-y-4">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-muted-foreground">页面不存在</p>
      <Link to="/" className="text-primary underline-offset-4 hover:underline">
        返回首页
      </Link>
    </div>
  )
}
