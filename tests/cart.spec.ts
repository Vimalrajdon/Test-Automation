import { test, expect } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

const users = JSON.parse(readFileSync(join(__dirname, '..', 'test-data', 'users.json'), 'utf-8'));

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.standard.username, users.standard.password);
});

test('shows added product in the cart', async ({ page }) => {
  const products = new ProductsPage(page);
  const cart = new CartPage(page);

  await products.addToCart('Sauce Labs Backpack');
  await products.openCart();

  await expect(cart.title).toBeVisible();
  await expect(cart.cartItems).toHaveCount(1);
  await expect(cart.cartItems).toContainText('Sauce Labs Backpack');
});

test('navigates from cart to checkout', async ({ page }) => {
  const products = new ProductsPage(page);
  const cart = new CartPage(page);

  await products.addToCart('Sauce Labs Bike Light');
  await products.openCart();
  await cart.checkout();

  await expect(page).toHaveURL(/checkout-step-one.html/);
});