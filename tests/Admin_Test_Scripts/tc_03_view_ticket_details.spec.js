import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketData from '../../test-data/QA/ticketData.json';

test('TC 03 View Newly added Ticket ', async ({ page }) => {

  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  // 1. Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);

  // 2. Open Tickets Menu
  await ticket.openTicketsMenu(ticketData.createTicket.menuLabel);
  await page.waitForTimeout(1000);
  await page.getByRole('combobox').click();
  await expect(page.getByRole('option', { name: 'Create New View' })).toBeVisible(); 
  await page.getByRole('option', { name: 'System Default' }).click();

  // 3. Switch to Table View
  await ticket.switchToTableView(
    ticketData.manageViewToggleColumns.tableViewButton
  );

  // 4. Verify tickets grid is visible
  await expect(
    page.getByRole('row').first()
  ).toBeVisible();

  // 5. Search ticket
  await ticket.searchTicket(ticketData.createTicket.ticketTitle);
await ticket.openFirstTicket();

  // 6. Verify ticket details page
  await expect(
    page.getByRole('heading', {
      name: ticketData.createTicket.ticketTitle
    })
  ).toBeVisible();

});