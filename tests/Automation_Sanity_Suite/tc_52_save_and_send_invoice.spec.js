import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { InvoicesPage } from '../../pages/InvoicesPage.js';
import invoicesDataRaw from '../../test-data/QA/InvoiceData.json';
const invoicesData = resolveTestData(invoicesDataRaw);

test('TC_Send Invoice with Supporting Documents', async ({ page }) => {
  const login = new LoginPage(page);
  const invoices = new InvoicesPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // Open Invoices menu
  await invoices.openInvoicesMenu(entity('invoice'));

  // Open specific invoice by title
  await invoices.openInvoiceByTitle(invoicesData.sendInvoice.invoiceTitle);

  // Click Send Invoice button
  await invoices.clickSendInvoice(invoicesData.sendInvoice.sendInvoiceButton);

  // Select "Send Invoice with Supporting Documents"
  await invoices.selectSendWithSupporting(invoicesData.sendInvoice.sendWithSupportingOption);

  // Assert success message
  await expect(
    invoices.getSuccessText(invoicesData.sendInvoice.successMessage)
  ).toBeVisible();
});
