import { test, expect } from '@playwright/test'

test.describe('試験フロー', () => {
  test('試験一覧ページが表示される', async ({ page }) => {
    await page.goto('/exam')
    await expect(page).toHaveTitle(/learn\.afterday\.work/)
    await expect(page.locator('h1')).toBeVisible()
  })

  test('選択肢を選んで回答できる @smoke', async ({ page }) => {
    await page.goto('/exam/kihon/kihon_2024_spring_q01')
    // 実装後にアサーションを追加
  })
})
