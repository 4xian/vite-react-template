import { test, expect } from '@playwright/test'

test('用户列表页加载', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('token', 'playwright-test-token')
  })

  await page.goto('/users')

  await expect(page.getByText('用户列表示例')).toBeVisible()
  await expect(page.locator('table')).toBeVisible()
  await expect(page.getByText('Ada Lovelace')).toBeVisible()
  await expect(page.getByText('ada@example.com')).toBeVisible()
})
