import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketData from '../../test-data/QA/ticketData.json' assert { type: "json" };

test('TC_Filter Ticket Customer Column', async ({ page }) => {
  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  await ticket.openTicketsMenu(ticketData.filterCustomerColumn.menuLabel);
  await ticket.switchToTableView(ticketData.filterCustomerColumn.tableViewButton);
  await ticket.openCustomerColumnHeader(
    ticketData.filterCustomerColumn.customerColumnHeaderText,
    ticketData.filterCustomerColumn.customerColumnHeaderIndex
  );
  await ticket.openCustomerColumnMenu(ticketData.filterCustomerColumn.customerColumnMenuButton);
  await ticket.openFilterDialog(ticketData.filterCustomerColumn.filterText);
  await ticket.fillFilterValue(
    ticketData.filterCustomerColumn.filterValueTextbox,
    ticketData.filterCustomerColumn.filterValue
  );

  await expect(page.getByRole(ticketData.filterCustomerColumn.gridRole))
    .toContainText(ticketData.filterCustomerColumn.noResultsText);
});
