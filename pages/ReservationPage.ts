import { Page, Locator, expect } from '@playwright/test';

export class ReservationPage {
  readonly page: Page;
  readonly initialReserveNowButton: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly finalReserveNowButton: Locator;
  readonly successMessage: Locator;
  readonly returnHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.initialReserveNowButton = page.locator('button#doReservation.btn.btn-primary.w-100.mb-3');
    // Asumiendo names estándar, de lo contrario se ajustan a las clases/IDs reales
    this.firstNameInput = page.locator('input[name="firstname"], input[placeholder*="Firstname"]');
    this.lastNameInput = page.locator('input[name="lastname"], input[placeholder*="Lastname"]');
    this.emailInput = page.locator('input[name="email"], input[placeholder*="Email"]');
    this.phoneInput = page.locator('input[name="phone"], input[placeholder*="Phone"]');
    // Según el flujo, el botón final tiene las mismas clases pero no id. O podemos usar el texto.
    this.finalReserveNowButton = page.locator('button.btn.btn-primary.w-100.mb-3:has-text("Reserve Now")').nth(1); // o el que no tenga ID
    this.successMessage = page.locator('p:has-text("Your booking has been confirmed for the following dates:")');
    this.returnHomeButton = page.locator('a[href="/"].btn.btn-primary.w-100.mb-3.mt-3:has-text("Return home")');
  }

  async clickInitialReserveNow() {
    await this.initialReserveNowButton.click();
  }

  async fillPersonalDetails(firstName: string, lastName: string, email: string, phone: string) {
    // Es posible que haya que esperar a que el formulario sea visible
    await this.firstNameInput.waitFor({ state: 'visible' });
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.phoneInput.fill(phone);
  }

  async submitReservation() {
    // Si el finalReserveNowButton se oculta o es el mismo, lo manejamos.
    // Usaremos el texto directamente para ser flexibles si cambia el DOM ligeramente.
    const buttons = this.page.locator('button:has-text("Reserve Now")');
    // Si hay más de uno, hacemos click en el último visible
    const count = await buttons.count();
    await buttons.nth(count - 1).click();
  }

  async verifySuccessAndReturn() {
    await expect(this.successMessage).toBeVisible({ timeout: 15000 });
    await this.returnHomeButton.click();
  }
}
