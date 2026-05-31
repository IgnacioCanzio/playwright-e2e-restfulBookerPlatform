import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ReservationPage } from '../pages/ReservationPage';
import { AdminLoginPage } from '../pages/AdminLoginPage';
import { AdminReportPage } from '../pages/AdminReportPage';

// Usamos serial para que el Test 2 se ejecute después del Test 1, 
// compartiendo el estado implícito (la reserva creada en el backend).
test.describe.serial('Flujo de Reserva de Habitación E2E', () => {

  // Variables compartidas entre los tests
  const guestFirstName = `Juan_${Date.now()}`;
  const guestLastName = 'Pérez';
  const guestEmail = 'juan.perez@example.com';
  const guestPhone = '123456789012';

  // Calculamos las fechas a nivel global para que ambos tests las conozcan
  const hoy = new Date();
  const randomOffset = Math.floor(Math.random() * 30) + 15;
  const checkInDate = new Date(hoy);
  checkInDate.setDate(hoy.getDate() + randomOffset);
  const checkOutDate = new Date(hoy);
  checkOutDate.setDate(hoy.getDate() + randomOffset + 5);

  // Formatos para el FrontEnd (UI usa DD/MM/YYYY)
  const formatUI = (d: Date) => d.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  
  // Formatos para la API (usualmente YYYY-MM-DD)
  const formatAPI = (d: Date) => d.toISOString().split('T')[0];

  test('Test 1: UI -> Reservar habitación completa', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    
    await homePage.clickInitialBookNow();
    await homePage.fillDates(formatUI(checkInDate), formatUI(checkOutDate));
    await homePage.selectMiddleRoom();

    const reservationPage = new ReservationPage(page);
    await reservationPage.clickInitialReserveNow();
    await reservationPage.fillPersonalDetails(guestFirstName, guestLastName, guestEmail, guestPhone);
    await reservationPage.submitReservation();
    await reservationPage.verifySuccessAndReturn();
  });

  test('Test 2: Admin -> Verificar reserva en el reporte', async ({ page }) => {
    // 1. Nos dirigimos a /admin y nos logueamos
    const adminLoginPage = new AdminLoginPage(page);
    
    await page.goto('https://automationintesting.online/admin');
    
    await adminLoginPage.login('admin', 'password');

    // 2. Nos aseguramos de ir a la vista de reportes
    const adminReportPage = new AdminReportPage(page);
    await adminReportPage.goto();

    // 3. Validar que la reserva exista con los datos del huésped y las fechas en la API
    await adminReportPage.verifyReservationExists(
      guestFirstName, 
      guestLastName, 
      formatAPI(checkInDate), 
      formatAPI(checkOutDate)
    );
  });
});
