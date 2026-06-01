import { test, expect } from '@playwright/test';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketDataRaw from '../../test-data/QA/ticketData.json';
const ticketData = resolveTestData(ticketDataRaw);

test ('TC 05 Delete Ticket ', async ({ page }) => {
  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  // 1. Login workflow (Service Engineer)
  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);

  // 2. Open ticket menu (sidebar and landing page)
  await ticket.openTicketsMenu();

  // 3. Open the ticket by its title
  await ticket.openTicketByTitle(ticketData.updateTicketStatus.ticketTitle);

  // 4. Delete ticket 
  await ticket.openMoreMenu();

  await ticket.deleteTicket();

  await ticket.confirmDelete();
  await ticket.verifyDeleteSuccess();
  await ticket.closeDeleteDialog();

});