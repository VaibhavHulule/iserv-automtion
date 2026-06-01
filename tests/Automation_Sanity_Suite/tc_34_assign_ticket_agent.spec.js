import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketDataRaw from '../../test-data/QA/ticketData.json';
const ticketData = resolveTestData(ticketDataRaw);

test('TC_Edit Ticket Assignee', async ({ page }) => {
  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  // 1. Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // 2. Go to Tickets
  await ticket.openTicketsMenu(entity('ticket'));

  // 3. Open the target ticket
  await ticket.openTicketByTitle(ticketData.editTicketAssignee.ticketTitle);

  // 4. Click the correct "Edit" button for assignee (using index from JSON)
  await ticket.clickEditAssignee(ticketData.editTicketAssignee.editButtonIndex);

  // 5. Change assignee in combobox
  await ticket.changeAssignee(
    ticketData.editTicketAssignee.assigneeCombobox,
    ticketData.editTicketAssignee.assigneeOption
  );

  // 6. Click Save
  await ticket.saveTicket(ticketData.editTicketAssignee.saveButton);

  // 7. Assert success alert
  await expect(
    ticket.getSuccessMessage(ticketData.editTicketAssignee.alertRole)
  ).toContainText(ticketData.editTicketAssignee.successMessage);
});
