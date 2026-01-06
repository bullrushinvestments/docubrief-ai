import { test, expect } from '@playwright/test';

test.describe('Landing Page', () => {
  test('should load landing page successfully', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
  });

  test('should display brand name in header', async ({ page }) => {
    await page.goto('/');
    const brandText = page.locator('text=DocuBrief AI').first();
    await expect(brandText).toBeVisible();
  });

  test('should have login link', async ({ page }) => {
    await page.goto('/');
    const loginLink = page.locator('a[href="/login"]');
    await expect(loginLink).toBeVisible();
  });

  test('should have signup CTA button', async ({ page }) => {
    await page.goto('/');
    const signupLink = page.locator('a[href="/signup"]').first();
    await expect(signupLink).toBeVisible();
  });

  test('should display features section', async ({ page }) => {
    await page.goto('/');
    const featuresHeading = page.locator('text=Powerful features');
    await expect(featuresHeading).toBeVisible();
  });

  test('should display pricing section', async ({ page }) => {
    await page.goto('/');
    const pricingHeading = page.locator('text=Simple, transparent pricing');
    await expect(pricingHeading).toBeVisible();
  });

  test('should display how it works section', async ({ page }) => {
    await page.goto('/');
    const howItWorksHeading = page.locator('text=How DocuBrief AI Works');
    await expect(howItWorksHeading).toBeVisible();
  });

  test('should have footer with legal links', async ({ page }) => {
    await page.goto('/');
    const privacyLink = page.locator('a[href="/privacy"]');
    await expect(privacyLink).toBeVisible();
  });
});
