import { createBrowserRouter } from 'react-router'
import { lazy, Suspense } from 'react'
import RootLayout from '@/components/layout/RootLayout'
import NotFoundPage from '@/pages/NotFoundPage'
import { PageLoader } from '@/components/common/PageLoader'
import { AuthGuard } from '@/router/guards/AuthGuard'

const HomePage = lazy(() => import('@/pages/HomePage'))
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'))
const UsersPage = lazy(() => import('@/pages/users/UsersPage'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<PageLoader />}>
            <HomePage />
          </Suspense>
        ),
      },
      {
        path: 'login',
        element: (
          <Suspense fallback={<PageLoader />}>
            <LoginPage />
          </Suspense>
        ),
      },
      {
        path: 'users',
        element: (
          <AuthGuard>
            <Suspense fallback={<PageLoader />}>
              <UsersPage />
            </Suspense>
          </AuthGuard>
        ),
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])
