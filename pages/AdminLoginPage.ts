import { Page, Locator } from '@playwright/test';

export class AdminLoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Cubrimos los selectores más comunes para username y password
    this.usernameInput = page.locator('input[name="username"], input#username, [data-testid="username"]');
    this.passwordInput = page.locator('input[name="password"], input#password, [data-testid="password"]');
    this.loginButton = page.locator('button:has-text("Login"), button#doLogin, [data-testid="submit"]');
  }

  async goto() {
    await this.page.goto('https://automationintesting.online/admin');
  }

  async login(username: string, password: string) {
    await this.usernameInput.waitFor({ state: 'visible' });
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
