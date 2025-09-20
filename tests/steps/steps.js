const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { expect } = require('@playwright/test');

const { LoginPage } = require('../pages/loginPage');
const { ProductsPage } = require('../pages/productsPage');
const { CartPage } = require('../pages/cartPage');
const { CheckoutPage } = require('../pages/checkoutPage');

let browser = null;
let context = null;
let page = null;
let loginPage, productsPage, cartPage, checkoutPage;

Before(async function () {
  try {
    // Para depuración visual usa headless: false y slowMo: 50
    //browser = await chromium.launch({ headless: true });
    browser = await chromium.launch({ headless: false, slowMo: 500 });

    context = await browser.newContext();
    page = await context.newPage();

    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
  } catch (err) {
    console.error('ERROR launching browser in Before hook:', err);
    // re-lanzamos para que Cucumber marque el escenario como failed
    throw err;
  }
});

After(async function () {
  // cerrar sólo si browser se creó correctamente
  try {
    if (page) {
      await page.close().catch(() => {});
    }
    if (context) {
      await context.close().catch(() => {});
    }
    if (browser) {
      await browser.close().catch(() => {});
    }
  } catch (err) {
    console.warn('Warning closing browser/context/page in After hook:', err);
  } finally {
    browser = null;
    context = null;
    page = null;
  }
});

/* Resto de tus step definitions (lo que ya tenías) */
Given('que el usuario abre la página de login', async function () {
  await loginPage.goto();
});

When('ingresa el usuario {string} y la contraseña {string}', async function (username, password) {
  await loginPage.login(username, password);
});

Then('debería ver la página de productos', async function () {
  expect(await productsPage.isInventoryVisible()).toBeTruthy();
});

Then('debería ver un mensaje de error', async function () {
  const error = await loginPage.getErrorMessage();
  expect(error).toContain('Epic sadface');
});

When('agrega un producto al carrito', async function () {
  await productsPage.addProductToCart();
});

When('navega al carrito', async function () {
  await productsPage.goToCart();
});

Then('debería ver el producto en el carrito', async function () {
  expect(await cartPage.isProductInCart()).toBeTruthy();
});

When('completa el checkout con datos {string} {string} {string}', async function (first, last, postal) {
  await cartPage.checkout();
  await checkoutPage.fillCheckoutForm(first, last, postal);
  await checkoutPage.finishOrder();
});

Then('debería ver la confirmación de compra', async function () {
  const msg = await checkoutPage.getConfirmationMessage();
  expect(msg).toContain('Thank you for your order!');
});
