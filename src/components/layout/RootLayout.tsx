import { Outlet } from 'react-router'
import { Toaster } from 'sonner'

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <Toaster richColors position="top-right" />
    </div>
  )
}
