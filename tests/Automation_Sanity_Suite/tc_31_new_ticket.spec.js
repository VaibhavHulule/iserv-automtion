import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketData from '../../test-data/QA/ticketData.json' assert { type: "json" };

test('TC_Create Ticket', async ({ page }) => {
  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  // 1. Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await login.closeShepherdIfPresent();

  // 2. Tickets Menu
  await ticket.openTicketsMenu(
    ticketData.createTicket.menuLabel,
    ticketData.createTicket.menuText
  );
  await login.closeShepherdIfPresent();

  // 3. New Ticket
  await ticket.clickNewTicket(ticketData.createTicket.newTicketButton);

  // 4. Select Customer
  await ticket.selectCustomer(
    ticketData.createTicket.customerCombo,
    ticketData.createTicket.customer
  );

  // 5. Select User
  await ticket.selectUser(
    ticketData.createTicket.userCombo,
    ticketData.createTicket.userOption
  );

  // 6. Select Equipment
  await ticket.selectEquipment(
    ticketData.createTicket.equipmentCombo,
    ticketData.createTicket.equipmentOption
  );

  // 7. Assignee
  await ticket.selectAssignee(
    ticketData.createTicket.assigneeCombo,
    ticketData.createTicket.assigneeOption
  );

  // 8. Schedule date
  await ticket.openDatePicker(ticketData.createTicket.dateButton);
  await ticket.pickDate(ticketData.createTicket.dateToPick);

  // 9. Priority
  await ticket.selectPriority(
    ticketData.createTicket.priorityCombo,
    ticketData.createTicket.priorityOption
  );

  // 10. Title and description
  await ticket.enterTicketTitle(ticketData.createTicket.ticketTitle);
  await ticket.enterTicketDescription(
    ticketData.createTicket.ticketDescriptionSelector,
    ticketData.createTicket.ticketDescription
  );

  // 11. Submit form
  await ticket.submit(ticketData.createTicket.submitButton);
  await login.closeShepherdIfPresent();

  // 12. Assert success message
  // await expect(
  //   ticket.getSuccessMessage(ticketData.createTicket.alertRole)
  // ).toContainText(ticketData.createTicket.successMessage);

  // 13. Assert ticket
  await expect((page.getByRole('alert'))).toContainText(ticketData.createTicket.successMessage);
  await expect(page.locator('h5')).toContainText(ticketData.createTicket.ticketTitle);
  await expect(page.getByRole('heading', {name: ticketData.createTicket.ticketTitle })).toBeVisible();

  
});
