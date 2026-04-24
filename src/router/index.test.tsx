import { describe, expect, it } from 'vitest'
import { router } from './index'

describe('router', () => {
  it('registers the users example route', () => {
    const rootRoute = router.routes.find((route) => route.path === '/')

    expect(rootRoute?.children?.some((route) => route.path === 'users')).toBe(true)
  })
})
