import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {
  test('should load login page successfully', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('h1')).toContainText('Welcome back');
  });

  test('should display email input field', async ({ page }) => {
    await page.goto('/login');
    const emailInput = page.locator('input[type="email"]');
    await expect(emailInput).toBeVisible();
  });

  test('should display password input field', async ({ page }) => {
    await page.goto('/login');
    const passwordInput = page.locator('input[type="password"]');
    await expect(passwordInput).toBeVisible();
  });

  test('should have sign in button', async ({ page }) => {
    await page.goto('/login');
    const signInButton = page.locator('button[type="submit"]');
    await expect(signInButton).toBeVisible();
    await expect(signInButton).toContainText('Sign in');
  });

  test('should have link to signup page', async ({ page }) => {
    await page.goto('/login');
    const signupLink = page.locator('a[href="/signup"]');
    await expect(signupLink).toBeVisible();
  });

  test('should have forgot password link', async ({ page }) => {
    await page.goto('/login');
    const forgotLink = page.locator('a[href="/forgot-password"]');
    await expect(forgotLink).toBeVisible();
  });

  test('should display brand logo', async ({ page }) => {
    await page.goto('/login');
    const brandText = page.locator('text=DocuBrief AI');
    await expect(brandText).toBeVisible();
  });
});
