import { test, expect } from '@playwright/test';

test.describe('Pricing Page', () => {
  test('should load pricing page successfully', async ({ page }) => {
    await page.goto('/pricing');
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
    await expect(heading).toContainText('plans');
  });

  test('should display free tier', async ({ page }) => {
    await page.goto('/pricing');
    const freeTier = page.locator('text=$0');
    await expect(freeTier).toBeVisible();
  });

  test('should display pro tier price', async ({ page }) => {
    await page.goto('/pricing');
    const proPrice = page.locator('text=$29');
    await expect(proPrice).toBeVisible();
  });

  test('should show monthly period indicator', async ({ page }) => {
    await page.goto('/pricing');
    const monthlyText = page.locator('text=/month');
    await expect(monthlyText).toBeVisible();
  });

  test('should have get started CTA', async ({ page }) => {
    await page.goto('/pricing');
    const ctaLink = page.locator('a[href="/signup"]').first();
    await expect(ctaLink).toBeVisible();
  });

  test('should display compare plans section', async ({ page }) => {
    await page.goto('/pricing');
    const comparePlans = page.locator('text=Compare plans');
    await expect(comparePlans).toBeVisible();
  });

  test('should display FAQ section', async ({ page }) => {
    await page.goto('/pricing');
    const faqSection = page.locator('text=FAQ');
    await expect(faqSection).toBeVisible();
  });

  test('should have pro upgrade button', async ({ page }) => {
    await page.goto('/pricing');
    const upgradeButton = page.locator('text=Upgrade to Pro').first();
    await expect(upgradeButton).toBeVisible();
  });
});
