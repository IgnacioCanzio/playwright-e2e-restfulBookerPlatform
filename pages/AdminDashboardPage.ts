import { Page, Locator, expect } from '@playwright/test';

export class AdminDashboardPage {
  readonly page: Page;
  readonly roomsLink: Locator;
  readonly frontPageLink: Locator;
  readonly logoutLink: Locator;
  readonly inboxIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.roomsLink = page.locator('a[href="#/admin/"]');
    this.frontPageLink = page.locator('a[href="#/"]');
    this.logoutLink = page.locator('a:has-text("Logout")');
    this.inboxIcon = page.locator('.fa-inbox'); // Para ver mensajes/reservas
  }

  async verifyDashboardVisible() {
    await expect(this.logoutLink).toBeVisible();
  }

  async verifyBookingExists(firstName: string, lastName: string) {
    // Aquí validaremos que la reserva aparece (puede ser en el calendario del admin o en una lista de mensajes)
    // En Restful-Booker, el admin ve los mensajes de contacto, o el calendario de reservas de la habitación.
    // Esta implementación asume que verificamos un elemento de texto.
    const bookingEntry = this.page.locator(`text=${firstName} ${lastName}`);
    await expect(bookingEntry).toBeVisible({ timeout: 10000 });
  }
}
