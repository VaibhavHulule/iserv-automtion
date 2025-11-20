import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketData from '../../test-data/QA/ticketData.json' assert { type: "json" };

test('TC_Filter Ticket Customer Column', async ({ page }) => {
  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  await ticket.openTicketsMenu(ticketData.filterCustomerColumn.menuLabel);
  await ticket.switchToTableView(ticketData.filterCustomerColumn.tableViewButton);

  // Use exact aria-label to target MUI grid's column menu (three dots)
  await ticket.openCustomerColumnMenu(ticketData.filterCustomerColumn.customerColumnMenuAria);

  await ticket.openFilterDialog(ticketData.filterCustomerColumn.filterText);
  await ticket.selectOperator(
    ticketData.filterCustomerColumn.operatorCombobox,
    ticketData.filterCustomerColumn.operatorOption
  );
  await ticket.fillFilterValue(
    ticketData.filterCustomerColumn.filterTextbox,
    ticketData.filterCustomerColumn.filterValue
  );
});
