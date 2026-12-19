import { test, expect } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

const users = JSON.parse(readFileSync(join(__dirname, '..', 'test-data', 'users.json'), 'utf-8'));

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.standard.username, users.standard.password);
});

test('completes checkout', async ({ page }) => {
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await products.addToCart('Sauce Labs Backpack');
  await products.openCart();
  await cart.checkout();
  await checkout.enterInformation('Test', 'User', '12345');

  await expect(page).toHaveURL(/checkout-step-two.html/);
  await checkout.finish();
  await expect(checkout.completeHeader).toBeVisible();
});

test('requires customer information', async ({ page }) => {
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await products.openCart();
  await cart.checkout();
  await checkout.continueButton.click();

  await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
});