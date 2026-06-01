import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js'; // ✅ FIX
import ticketDataRaw from '../../test-data/QA/ticketData.json';
const ticketData = resolveTestData(ticketDataRaw); // ✅ FIX

//test('TC 02 Create 10 Tickets', async ({ page }) => {
test('TC 22 Create 10 Tickets', async ({ page }) => {
  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);

  for (let i = 1; i <= 10; i++) {

    await ticket.openTicketsMenu();

    await ticket.clickNewTicket(entity('ticket', 'newButton'));

    await ticket.selectCustomer(
      ticketData.createTicket.customerCombo,
      ticketData.createTicket.customer
    );

    await ticket.selectUser(
      ticketData.createTicket.userCombo,
      ticketData.createTicket.userOption
    );

    await ticket.selectEquipment(
      ticketData.createTicket.equipmentCombo,
      ticketData.createTicket.equipmentOption
    );

    await ticket.selectAssignee(
      ticketData.createTicket.assigneeCombo,
      ticketData.createTicket.assigneeOption
    );

    await ticket.openDatePicker(ticketData.createTicket.dateButton);
    await ticket.pickDate(ticketData.createTicket.dateToPick);

    await ticket.selectPriority(
      ticketData.createTicket.priorityCombo,
      ticketData.createTicket.priorityOption
    );

    // ✅ Dynamic data
    await ticket.enterTicketTitle(`Ticket ${i}`);
    await ticket.enterTicketDescription(
      ticketData.createTicket.ticketDescriptionSelector,
      `This is description for Ticket ${i}`
    );

    await ticket.submit(ticketData.createTicket.submitButton);

    await expect(
      ticket.getSuccessMessage(ticketData.createTicket.alertRole)
    ).toContainText(ticketData.createTicket.successMessage);

    // ⚠️ IMPORTANT (prevents failure after first ticket)
    await page.waitForLoadState('networkidle');
  }
});