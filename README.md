# QA Automation Portfolio

Playwright (JavaScript): test UI SauceDemo dan API Restful Booker, pakai Page Object, jalan di GitHub Actions.

## Skenario
- Login: berhasil, password salah, user terkunci, username kosong
- Keranjang: tambah barang
- API: ambil daftar booking

## Cara menjalankan
    npm ci
    npx playwright install chromium
    npm test
    npx playwright show-report
