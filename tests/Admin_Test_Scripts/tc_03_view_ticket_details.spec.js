import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketDataRaw from '../../test-data/QA/ticketData.json';
const ticketData = resolveTestData(ticketDataRaw);

test('TC 03 View Newly added Ticket ', async ({ page }) => {

  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  // 1. Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);

  // 2. Open Tickets Menu
  await ticket.openTicketsMenu(entity('ticket'));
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