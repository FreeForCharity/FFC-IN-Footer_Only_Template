import { test } from '@playwright/test'

// Throwaway: pictures of the built page for review. This branch is never merged.
for (const [name, width, height] of [
  ['phone', 390, 844],
  ['desktop', 1280, 900],
] as const) {
  test(`picture ${name}`, async ({ page }, info) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    await page.waitForTimeout(3000)
    await page.screenshot({ path: `test-results/pictures/${info.project.name}-${name}-first.png` })
    const decline = page.getByRole('button', { name: /decline all/i })
    if (await decline.count()) await decline.first().click()
    await page.waitForTimeout(800)
    await page.screenshot({
      path: `test-results/pictures/${info.project.name}-${name}-full.png`,
      fullPage: true,
    })
  })
}
