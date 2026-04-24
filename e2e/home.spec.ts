import { test, expect } from '@playwright/test'

test('首页加载正常', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('i18nextLng', 'zh')
  })

  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Vite React 模板')
  await expect(page.getByRole('group', { name: '主题切换' })).toBeVisible()
  await expect(page.getByRole('group', { name: '语言切换' })).toBeVisible()
})

test('主题切换功能', async ({ page }) => {
  await page.goto('/')

  const html = page.locator('html')

  await page.getByRole('button', { name: '切换到深色主题' }).click()
  await expect(html).toHaveClass(/dark/)

  await page.getByRole('button', { name: '切换到浅色主题' }).click()
  await expect(html).toHaveClass(/light/)
})

test('语言切换功能', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('button', { name: 'English' }).click()
  await expect(page.getByText('Theme & i18n')).toBeVisible()
})

test('导航到登录页', async ({ page }) => {
  await page.goto('/login')

  await expect(page.getByRole('heading', { name: /登录/i })).toBeVisible()
})
