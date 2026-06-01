import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketDataRaw from '../../test-data/QA/ticketData.json';
const ticketData = resolveTestData(ticketDataRaw);

test('TC 02 Create Ticket', async ({ page }) => {
  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  // 1. Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);

  // 2. Tickets Menu
  await ticket.openTicketsMenu();

  // 3. New Ticket
  await ticket.clickNewTicket(entity('ticket', 'newButton'));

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
  // await ticket.selectEquipment(
  //   ticketData.createTicket.equipmentCombo,
  //   ticketData.createTicket.equipmentOption
  // );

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

  // 12. Assert success message
  await expect(
    ticket.getSuccessMessage(ticketData.createTicket.alertRole)
  ).toContainText(ticketData.createTicket.successMessage);

  
});
