import { test, expect } from '@playwright/test';

test.describe('Signup Page', () => {
  test('should load signup page successfully', async ({ page }) => {
    await page.goto('/signup');
    await expect(page.locator('h1')).toContainText('Create your account');
  });

  test('should display name input field', async ({ page }) => {
    await page.goto('/signup');
    const nameInput = page.locator('input[name="name"]');
    await expect(nameInput).toBeVisible();
  });

  test('should display email input field', async ({ page }) => {
    await page.goto('/signup');
    const emailInput = page.locator('input[type="email"]');
    await expect(emailInput).toBeVisible();
  });

  test('should display password input field', async ({ page }) => {
    await page.goto('/signup');
    const passwordInput = page.locator('input[name="password"]');
    await expect(passwordInput).toBeVisible();
  });

  test('should display confirm password field', async ({ page }) => {
    await page.goto('/signup');
    const confirmPasswordInput = page.locator('input[name="confirmPassword"]');
    await expect(confirmPasswordInput).toBeVisible();
  });

  test('should have terms checkbox', async ({ page }) => {
    await page.goto('/signup');
    const termsCheckbox = page.locator('input[name="terms"]');
    await expect(termsCheckbox).toBeVisible();
  });

  test('should have create account button', async ({ page }) => {
    await page.goto('/signup');
    const createButton = page.locator('button[type="submit"]');
    await expect(createButton).toBeVisible();
    await expect(createButton).toContainText('Create account');
  });

  test('should have link to login page', async ({ page }) => {
    await page.goto('/signup');
    const loginLink = page.locator('a[href="/login"]');
    await expect(loginLink).toBeVisible();
  });

  test('should have terms and privacy links', async ({ page }) => {
    await page.goto('/signup');
    const termsLink = page.locator('a[href="/terms"]');
    const privacyLink = page.locator('a[href="/privacy"]');
    await expect(termsLink).toBeVisible();
    await expect(privacyLink).toBeVisible();
  });
});
