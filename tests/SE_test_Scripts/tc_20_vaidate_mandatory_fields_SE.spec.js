import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketData from '../../test-data/QA/ticketData.json' assert { type: "json" };

test('TC_Create Ticket Required Fields Validation', async ({ page }) => {
  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  // 1. Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);
  // 2. Open Tickets
  await ticket.openTicketsMenu(ticketData.createTicketRequiredFields.menuLabel);

  // 3. Click New Ticket
  await ticket.clickNewTicket(ticketData.createTicketRequiredFields.newTicketButton);

  // 4. Click Submit WITHOUT filling fields
  await ticket.submit(ticketData.createTicketRequiredFields.submitButton);

  // 5. Assert required fields message
  await expect(
    ticket.getSuccessMessage(ticketData.createTicketRequiredFields.alertRole)
  ).toContainText(ticketData.createTicketRequiredFields.errorMessage);
});
