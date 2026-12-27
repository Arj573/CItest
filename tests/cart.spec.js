const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('tambah barang ke keranjang', async ({ page }) => {
  await new LoginPage(page).login('standard_user', 'secret_sauce');
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
});
