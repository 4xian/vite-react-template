import { http, HttpResponse } from 'msw'

const users = [
  {
    id: 'user-1',
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    role: 'Admin',
    status: 'Active',
    createdAt: '2026-04-14',
  },
  {
    id: 'user-2',
    name: 'Grace Hopper',
    email: 'grace@example.com',
    role: 'Editor',
    status: 'Active',
    createdAt: '2026-04-12',
  },
  {
    id: 'user-3',
    name: 'Linus Torvalds',
    email: 'linus@example.com',
    role: 'Viewer',
    status: 'Inactive',
    createdAt: '2026-04-10',
  },
]

function resolveApiUrl(path: string) {
  const baseUrl = import.meta.env.VITE_API_BASE_URL.replace(/\/$/, '')
  const normalizedPath = path.startsWith('/') ? path : `/${path}`

  return `${baseUrl}${normalizedPath}`
}

export const handlers = [
  http.get(resolveApiUrl('/users'), () => {
    return HttpResponse.json(users)
  }),
]
