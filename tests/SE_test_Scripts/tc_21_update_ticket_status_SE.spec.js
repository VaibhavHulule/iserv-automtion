import { test, expect } from '@playwright/test';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketDataRaw from '../../test-data/QA/ticketData.json';
const ticketData = resolveTestData(ticketDataRaw);

test('TC_Update Ticket Status', async ({ page }) => {
  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  // 1. Login workflow (Service Engineer)
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // 2. Open ticket menu (sidebar and landing page)
  await ticket.openTicketsMenu();

  // 3. Open the ticket by its title
  await ticket.openTicketByTitle(ticketData.updateTicketStatus.ticketTitle);

  // 4. Change ticket status to Closed
  await ticket.changeStatus(
    ticketData.updateTicketStatus.statusLabel,
    ticketData.updateTicketStatus.statusOption
  );

  // 5. Assert status update alert
  await expect(
    ticket.getSuccessMessage(ticketData.updateTicketStatus.alertRole)
  ).toContainText(ticketData.updateTicketStatus.successMessage);
});
