import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly bookNowLink: Locator;
  readonly checkInInput: Locator;
  readonly checkOutInput: Locator;
  readonly searchAvailabilityButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.bookNowLink = page.locator('a[href="#booking"].btn-primary.btn-lg');
    // Ajustar si los nombres/clases del datepicker son diferentes.
    // Comúnmente son inputs con name="checkin" o identificables.
    this.checkInInput = page.locator('.react-datepicker__input-container input').nth(0);
    this.checkOutInput = page.locator('.react-datepicker__input-container input').nth(1);
    this.searchAvailabilityButton = page.locator('button:has-text("Check Availability")').first();
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickInitialBookNow() {
    await this.bookNowLink.click();
  }

  async fillDates(checkInDate: string, checkOutDate: string) {
    // Intenta llenar la fecha directamente. Si es un datepicker complejo, 
    // tal vez requiera clicks específicos en el calendario.
    await this.checkInInput.fill(checkInDate);
    await this.checkOutInput.fill(checkOutDate);
    // Presionamos Enter o Escape por si el calendario queda abierto tapando la vista
    await this.page.keyboard.press('Escape'); 
    
    if (await this.searchAvailabilityButton.isVisible()) {
        await this.searchAvailabilityButton.click();
    }
  }

  async selectMiddleRoom() {
    // Esperamos a que los botones de "Book now" de las habitaciones aparezcan
    const roomButtons = this.page.locator('a.btn.btn-primary:has-text("Book now")');
    await roomButtons.first().waitFor({ state: 'visible' });

    const count = await roomButtons.count();
    if (count === 0) {
      throw new Error('No se encontraron habitaciones disponibles');
    }

    // Elegir la habitación del medio
    const middleIndex = Math.floor(count / 2);
    await roomButtons.nth(middleIndex).click();
  }
}
