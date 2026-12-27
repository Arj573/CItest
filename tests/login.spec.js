const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const cases = [
  { name: 'password salah', user: 'standard_user', pass: 'salah', message: 'do not match' },
  { name: 'user terkunci', user: 'locked_out_user', pass: 'secret_sauce', message: 'locked out' },
  { name: 'username kosong', user: '', pass: 'secret_sauce', message: 'Username is required' },
];

test('login berhasil', async ({ page }) => {
  await new LoginPage(page).login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory/);
});

for (const c of cases) {
  test(`login gagal: ${c.name}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(c.user, c.pass);
    await expect(loginPage.error).toContainText(c.message);
  });
}
