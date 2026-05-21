import { test, expect } from '@playwright/test'

test.describe('コーディングテストフロー', () => {
  test('コーディング問題ページが表示される', async ({ page }) => {
    await page.goto('/coding')
    await expect(page).toHaveTitle(/learn\.afterday\.work/)
  })

  test('スマホ幅でレイアウトが崩れない', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/coding/algo_001_two-sum')
    await expect(page.locator('main')).toBeVisible()
  })
})
