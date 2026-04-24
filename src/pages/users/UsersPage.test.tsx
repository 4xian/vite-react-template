import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { http } from '@/lib/axios'
import UsersPage from './UsersPage'

vi.mock('@/lib/axios', () => ({
  http: {
    get: vi.fn(),
  },
}))

describe('UsersPage', () => {
  it('renders users returned by the API', async () => {
    vi.mocked(http.get).mockResolvedValue({
      data: [
        {
          id: 'user-1',
          name: 'Ada Lovelace',
          email: 'ada@example.com',
          role: 'Admin',
          status: 'Active',
          createdAt: '2026-04-14',
        },
      ],
    })

    const queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
      },
    })

    render(
      <QueryClientProvider client={queryClient}>
        <UsersPage />
      </QueryClientProvider>
    )

    expect(await screen.findByText('Ada Lovelace')).toBeInTheDocument()
    expect(screen.getByText('ada@example.com')).toBeInTheDocument()
    expect(screen.getByText('Admin')).toBeInTheDocument()
  })
})
