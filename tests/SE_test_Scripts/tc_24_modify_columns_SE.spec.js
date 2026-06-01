import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketDataRaw from '../../test-data/QA/ticketData.json';
const ticketData = resolveTestData(ticketDataRaw);

test('TC_Manage View Toggle Columns', async ({ page }) => {
  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  // 1. Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // 2. Open Tickets
  await ticket.openTicketsMenu(entity('ticket'));

  // 3. Open Manage View dialog
  await ticket.clickManageView(ticketData.manageViewToggleColumns.manageViewButton);

  // 4. Open Columns dropdown
  await ticket.openColumnsCombobox(ticketData.manageViewToggleColumns.columnsCombobox);

  // 5. Check "Ticket Number" checkbox
  await ticket.toggleColumnCheckbox(ticketData.manageViewToggleColumns.ticketNumberOption, true);

  // 6. Click "Status" option (toggle off/on or select)
  await ticket.clickColumnOption(ticketData.manageViewToggleColumns.statusOption);

  // 7. Save
  await ticket.saveManageView(ticketData.manageViewToggleColumns.saveButton);

  // 8. Assert success message
  await expect(
    ticket.getSuccessMessage(ticketData.manageViewToggleColumns.alertRole)
  ).toContainText(ticketData.manageViewToggleColumns.successMessage);

  // 9. Switch to Board View
  await ticket.switchToBoardView(ticketData.manageViewToggleColumns.boardViewButton);

  // 10. Switch back to Table View
  await ticket.switchToTableView(ticketData.manageViewToggleColumns.tableViewButton);
});
