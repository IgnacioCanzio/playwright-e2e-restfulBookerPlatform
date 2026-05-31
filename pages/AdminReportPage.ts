import { Page, expect, Locator } from '@playwright/test';

export class AdminReportPage {
  readonly page: Page;
  private interceptedBookings: any[] = [];
  
  constructor(page: Page) {
    this.page = page;
    
    // Configuramos un listener pasivo que atrape todas las respuestas de la API de reportes
    this.page.on('response', async (response) => {
      // Usualmente el endpoint de reportes contiene '/report'
      if (response.url().includes('/report') && response.status() === 200) {
        try {
          const data = await response.json();
          // El formato suele ser { report: [...] }
          if (data.report && Array.isArray(data.report)) {
            this.interceptedBookings.push(...data.report);
          }
        } catch (e) {
          // Ignoramos errores de parseo de otras peticiones
        }
      }
    });
  }

  async goto() {
    // Al entrar a /admin estamos en la pestaña de "Rooms" por defecto.
    // Usamos el ID exacto del enlace para evitar ambigüedades.
    const reportLink = this.page.locator('#reportLink');
    await reportLink.waitFor({ state: 'visible' });
    
    // A veces el click en SPA necesita tiempo para hidratar. Forzamos un pequeño respiro antes.
    await this.page.waitForTimeout(1000);
    await reportLink.click();
    
    // Le damos un momento para que el componente de calendario aparezca en pantalla
    // Esperaremos dinámicamente al .rbc-toolbar en el siguiente método, pero damos 2s por seguridad.
    await this.page.waitForTimeout(2000); 
  }

  async verifyReservationExists(firstName: string, lastName: string, checkInAPI: string, checkOutAPI: string) {
    // Primero, nos aseguramos de que el calendario principal (toolbar) esté visible 
    // para saber que la página terminó de cargar tras el login.
    const toolbar = this.page.locator('.rbc-toolbar');
    await toolbar.waitFor({ state: 'visible', timeout: 15000 });

    const guestEventLocator = this.page.locator(`.rbc-event-content:has-text("${firstName}")`);
    
    // Navegaremos el calendario dándole a "Next" hasta 3 veces si no lo encontramos de entrada.
    for (let i = 0; i < 3; i++) {
      // Esperamos un pequeño momento por si los eventos de la API tardan en pintar
      await this.page.waitForTimeout(1000);

      if (await guestEventLocator.first().isVisible().catch(() => false)) {
        break; // ¡Encontrado!
      }
      
      const nextBtn = this.page.locator('button:has-text("Next")');
      if (await nextBtn.isVisible()) {
        await nextBtn.click();
      }
    }
    
    // Validación 1: UI
    await expect(guestEventLocator.first()).toBeVisible({ timeout: 15000 });
    
    // Validación 2: API (Network Interception)
    // Buscamos dentro de los datos cacheados por nuestro interceptor
    const apiBooking = this.interceptedBookings.find(b => b.title && b.title.includes(firstName));
    
    // Aseguramos que el backend haya devuelto el registro y comparamos las fechas
    expect(apiBooking).toBeDefined();
    expect(apiBooking.start.substring(0, 10)).toBe(checkInAPI);
    expect(apiBooking.end.substring(0, 10)).toBe(checkOutAPI);
  }
}
