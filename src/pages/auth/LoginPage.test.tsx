import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import LoginPage from './LoginPage'

describe('LoginPage', () => {
  it('renders the login form fields', () => {
    render(<LoginPage />)

    expect(screen.getByLabelText(/邮箱|email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/密码|password/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /登录|login/i })).toBeInTheDocument()
  })
})
