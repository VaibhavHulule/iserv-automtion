import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketData from '../../test-data/QA/ticketData.json' assert { type: "json" };

test('TC_Edit Ticket Assignee', async ({ page }) => {
  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  // 1. Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // 2. Go to Tickets
  await ticket.openTicketsMenu(ticketData.editTicketAssignee.menuLabel);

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
