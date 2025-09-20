class ProductsPage {
  constructor(page) {
    this.page = page;
    this.inventoryList = '.inventory_list';
    this.addToCartButton = '#add-to-cart-sauce-labs-backpack';
    this.cartIcon = '.shopping_cart_link';
  }

  async isInventoryVisible() {
    return this.page.isVisible(this.inventoryList);
  }

  async addProductToCart() {
    await this.page.click(this.addToCartButton);
  }

  async goToCart() {
    await this.page.click(this.cartIcon);
  }
}

module.exports = { ProductsPage };
