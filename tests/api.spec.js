const { test, expect } = require('@playwright/test');

const API = 'https://restful-booker.herokuapp.com';

test('API: daftar booking bisa diambil', async ({ request }) => {
  const response = await request.get(`${API}/booking`);
  expect(response.status()).toBe(200);
  expect(Array.isArray(await response.json())).toBeTruthy();
});
