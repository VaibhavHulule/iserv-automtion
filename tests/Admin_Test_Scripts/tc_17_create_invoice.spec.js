import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { InvoicesPage } from '../../pages/InvoicesPage.js';
import invoicesDataRaw from '../../test-data/QA/InvoiceData.json';
const invoicesData = resolveTestData(invoicesDataRaw);

test('TC 17 Create Invoice', async ({ page }) => {
  const login = new LoginPage(page);
  const invoices = new InvoicesPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // Open Invoices menu
  await invoices.openInvoicesMenu(entity('invoice'));

  // Create Invoice
  await invoices.clickCreateInvoice(entity('invoice', 'createButton'));

  // Select Ticket
  await invoices.selectTicket(
    invoicesData.createInvoice.ticketCombobox,
    invoicesData.createInvoice.ticketOption
  );

  // Select Service Report
  await invoices.selectServiceReport(
    invoicesData.createInvoice.serviceReportCombobox,
    invoicesData.createInvoice.serviceReportOption
  );

  // Pick Date
  await invoices.pickDate(
    invoicesData.createInvoice.chooseDateButton,
    invoicesData.createInvoice.dateGridcell
  );

  // Select Billing Address
  await invoices.selectBillingAddress(
    invoicesData.createInvoice.billingAddressCombobox,
    invoicesData.createInvoice.billingAddressOption
  );

  // Fill PO Number
  await invoices.fillPONumber(
    invoicesData.createInvoice.poNumberTextbox,
    invoicesData.createInvoice.poNumber
  );

  // Fill Notes
  await invoices.fillNotes(
    invoicesData.createInvoice.notesTextbox,
    invoicesData.createInvoice.notes
  );

  // Next
  await invoices.clickNext(invoicesData.createInvoice.nextButton);

  // Canvas signature
  await invoices.canvasClicks(invoicesData.createInvoice.canvasClicks);

  // Save & Send
  await invoices.saveAndSend(invoicesData.createInvoice.saveAndSendButton);

  // Confirm Send
  await invoices.confirmSend(invoicesData.createInvoice.confirmSendButton);

  // Assert invoice created
  await expect(
    invoices.getRowgroup(invoicesData.createInvoice.rowgroupRole)
  ).toContainText(invoicesData.createInvoice.successText);
});
