import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketDataRaw from '../../test-data/QA/ticketData.json';
const ticketData = resolveTestData(ticketDataRaw);

test('TC_Create Ticket Required Fields Validation', async ({ page }) => {
  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  // 1. Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);
  // 2. Open Tickets
  await ticket.openTicketsMenu(entity('ticket'));

  // 3. Click New Ticket
  await ticket.clickNewTicket(entity('ticket', 'newButton'));

  // 4. Click Submit WITHOUT filling fields
  await ticket.submit(ticketData.createTicketRequiredFields.submitButton);

  // 5. Assert required fields message
  await expect(
    ticket.getSuccessMessage(ticketData.createTicketRequiredFields.alertRole)
  ).toContainText(ticketData.createTicketRequiredFields.errorMessage);
});
