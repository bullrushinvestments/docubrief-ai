import { test, expect } from '@playwright/test';

test.describe('Dashboard Page', () => {
  test('should load dashboard page successfully', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page.locator('h1')).toContainText('Dashboard');
  });

  test('should display navigation sidebar', async ({ page }) => {
    await page.goto('/dashboard');
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();
  });

  test('should have new document button', async ({ page }) => {
    await page.goto('/dashboard');
    const newDocButton = page.locator('button:has-text("New Document")');
    await expect(newDocButton).toBeVisible();
  });

  test('should display document history section', async ({ page }) => {
    await page.goto('/dashboard');
    const historySection = page.locator('text=Document history');
    await expect(historySection).toBeVisible();
  });

  test('should have settings link in navigation', async ({ page }) => {
    await page.goto('/dashboard');
    const settingsLink = page.locator('a[href="/dashboard/settings"]');
    await expect(settingsLink).toBeVisible();
  });

  test('should display usage stats section', async ({ page }) => {
    await page.goto('/dashboard');
    const usageStats = page.locator('text=Usage stats');
    await expect(usageStats).toBeVisible();
  });

  test('should show documents processed stat', async ({ page }) => {
    await page.goto('/dashboard');
    const docsProcessed = page.locator('text=Documents processed');
    await expect(docsProcessed).toBeVisible();
  });
});
