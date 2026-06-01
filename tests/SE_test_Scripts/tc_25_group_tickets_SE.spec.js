import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketDataRaw from '../../test-data/QA/ticketData.json';
const ticketData = resolveTestData(ticketDataRaw);

test('TC_Manage View Group By Status', async ({ page }) => {
  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  await ticket.openTicketsMenu(entity('ticket'));
  await ticket.clickManageView(ticketData.manageViewGroupByStatus.manageViewButton);
  await ticket.openGroupByCombobox(ticketData.manageViewGroupByStatus.groupByCombobox);
  await ticket.selectGroupByOption(ticketData.manageViewGroupByStatus.groupByOption);
  await ticket.saveManageView(ticketData.manageViewGroupByStatus.saveButton);

  await expect(
    ticket.getSuccessMessage(ticketData.manageViewGroupByStatus.alertRole)
  ).toContainText(ticketData.manageViewGroupByStatus.successMessage);
});
