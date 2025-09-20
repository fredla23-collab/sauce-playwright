class CartPage {
  constructor(page) {
    this.page = page;
    this.checkoutButton = '#checkout';
  }

  async isProductInCart() {
    return this.page.isVisible('.cart_item');
  }

  async checkout() {
    await this.page.click(this.checkoutButton);
  }
}

module.exports = { CartPage };
