class LoginPage {
  constructor(page) {
    this.page = page;
    this.error = page.getByTestId('error');
  }

  async login(username, password) {
    await this.page.goto('/');
    await this.page.getByTestId('username').fill(username);
    await this.page.getByTestId('password').fill(password);
    await this.page.getByTestId('login-button').click();
  }
}

module.exports = { LoginPage };
