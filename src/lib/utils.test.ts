import { describe, it, expect } from 'vitest'
import { cn } from './utils'

describe('cn()', () => {
  it('合并 className', () => {
    expect(cn('foo', 'bar')).toBe('foo bar')
  })

  it('处理条件 className', () => {
    const isBarVisible = false

    expect(cn('foo', isBarVisible && 'bar', 'baz')).toBe('foo baz')
  })

  it('tailwind-merge 去除冲突类', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4')
  })
})
