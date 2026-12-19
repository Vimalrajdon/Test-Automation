import { test, expect } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';

const users = JSON.parse(readFileSync(join(__dirname, '..', 'test-data', 'users.json'), 'utf-8'));

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.standard.username, users.standard.password);
});

test('displays the inventory', async ({ page }) => {
  const products = new ProductsPage(page);

  await expect(products.title).toBeVisible();
  await expect(products.inventoryItems).toHaveCount(6);
});

test('sorts products by name from Z to A', async ({ page }) => {
  const products = new ProductsPage(page);

  await products.sortSelect.selectOption('za');

  await expect(products.inventoryItems.first()).toContainText('Test.allTheThings() T-Shirt');
});

test('adds and removes a product', async ({ page }) => {
  const products = new ProductsPage(page);

  await products.addToCart('Sauce Labs Backpack');
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  await products.removeFromCart('Sauce Labs Backpack');
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
});