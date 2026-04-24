import { useTitle } from 'ahooks'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { toast } from 'sonner'
import { useUIStore } from '@/store/uiStore'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

export default function HomePage() {
  const { t } = useTranslation()
  const { theme, sidebarOpen, toggleSidebar } = useUIStore()
  const [inputValue, setInputValue] = useState('')

  useTitle(import.meta.env.VITE_APP_NAME)

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-8">
      {/* 标题区 */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight">{t('app.name')}</h1>
          <Badge variant="secondary">v1.0.0</Badge>
        </div>
        <p className="text-muted-foreground">{t('app.description')}</p>
      </div>

      <Separator />

      {/* 主题 & 语言切换 */}
      <Card>
        <CardHeader>
          <CardTitle>{t('home.themeAndI18n')}</CardTitle>
          <CardDescription>
            {t('home.currentTheme')}：{theme}，页面标题由 ahooks 管理
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <ThemeToggle />
          <LanguageSwitcher />
        </CardContent>
      </Card>

      {/* Zustand Store 示例 */}
      <Card>
        <CardHeader>
          <CardTitle>{t('home.zustandExample')}</CardTitle>
          <CardDescription>{t('home.zustandDesc')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">{t('home.sidebarStatus')}：</span>
            <Badge variant={sidebarOpen ? 'default' : 'outline'}>
              {sidebarOpen ? t('home.expanded') : t('home.collapsed')}
            </Badge>
          </div>
          <Button variant="outline" onClick={toggleSidebar}>
            {t('home.toggleSidebar')}
          </Button>
        </CardContent>
      </Card>

      {/* shadcn 组件示例 */}
      <Card>
        <CardHeader>
          <CardTitle>{t('home.shadcnExample')}</CardTitle>
          <CardDescription>{t('home.shadcnDesc')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Button variants */}
          <div className="space-y-2">
            <p className="text-sm font-medium">{t('home.buttonVariants')}</p>
            <div className="flex flex-wrap gap-2">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </div>
          </div>

          {/* Button sizes */}
          <div className="space-y-2">
            <p className="text-sm font-medium">{t('home.buttonSizes')}</p>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
            </div>
          </div>

          {/* Input */}
          <div className="space-y-2">
            <p className="text-sm font-medium">{t('home.inputExample')}</p>
            <div className="flex gap-2 max-w-sm">
              <Input
                placeholder={t('home.inputPlaceholder')}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <Button
                onClick={() => {
                  if (!inputValue) {
                    return
                  }

                  toast.success(`输入内容：${inputValue}`)
                  setInputValue('')
                }}
              >
                {t('home.submit')}
              </Button>
            </div>
          </div>

          {/* Badge variants */}
          <div className="space-y-2">
            <p className="text-sm font-medium">{t('home.badgeExample')}</p>
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Toast 示例 */}
      <Card>
        <CardHeader>
          <CardTitle>{t('home.toastExample')}</CardTitle>
          <CardDescription>{t('home.toastDesc')}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button onClick={() => toast.success('操作成功！')}>Success</Button>
          <Button variant="destructive" onClick={() => toast.error('操作失败！')}>
            Error
          </Button>
          <Button variant="outline" onClick={() => toast.warning('请注意！')}>
            Warning
          </Button>
          <Button variant="secondary" onClick={() => toast.info('提示信息')}>
            Info
          </Button>
          <Button variant="ghost" onClick={() => toast.loading('加载中...')}>
            Loading
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('home.mswTableExample')}</CardTitle>
          <CardDescription>{t('home.mswTableDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link to="/users">{t('home.openUserList')}</Link>
          </Button>
        </CardContent>
      </Card>

      {/* 路由说明 */}
      <Card>
        <CardHeader>
          <CardTitle>{t('home.routerConfig')}</CardTitle>
          <CardDescription>{t('home.routerDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="bg-muted rounded-md p-4 text-xs overflow-auto">{`// src/router/index.tsx
export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,     // 根布局（含 Toaster）
    children: [
      { index: true, element: <HomePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'users', element: <UsersPage /> },  // 已添加 AuthGuard
    ],
  },
  { path: '*', element: <NotFoundPage /> },  // 404
])`}</pre>
        </CardContent>
      </Card>
    </div>
  )
}
