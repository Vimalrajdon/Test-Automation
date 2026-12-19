import { Locator, Page } from '@playwright/test';

export class ProductsPage {
  readonly title: Locator;
  readonly inventoryItems: Locator;
  readonly sortSelect: Locator;
  readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByText('Products', { exact: true });
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async addToCart(productName: string): Promise<void> {
    const product = this.page
      .locator('[data-test="inventory-item"]')
      .filter({ has: this.page.getByText(productName, { exact: true }) });
    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeFromCart(productName: string): Promise<void> {
    const product = this.page
      .locator('[data-test="inventory-item"]')
      .filter({ has: this.page.getByText(productName, { exact: true }) });
    await product.getByRole('button', { name: 'Remove' }).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}