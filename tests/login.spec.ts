import { test, expect } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';

const users = JSON.parse(readFileSync(join(__dirname, '..', 'test-data', 'users.json'), 'utf-8'));

test('logs in with valid credentials', async ({ page }) => {
  const login = new LoginPage(page);
  const products = new ProductsPage(page);

  await login.goto();
  await login.login(users.standard.username, users.standard.password);

  await expect(products.title).toBeVisible();
  await expect(page).toHaveURL(/inventory.html/);
});

test('shows an error for invalid credentials', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login(users.invalid.username, users.invalid.password);

  await expect(login.errorMessage).toContainText('Username and password do not match');
});

test('shows an error for a locked out user', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login(users.locked.username, users.locked.password);

  await expect(login.errorMessage).toContainText('Sorry, this user has been locked out');
});
