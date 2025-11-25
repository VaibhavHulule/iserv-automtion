import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { CustomersPage } from '../../pages/CustomersPage';
import CustomerData from '../../test-data/QA/CustomersData.json';

test('TC_11 Verify SE can view customer details', async ({ page }) => {
  const login = new LoginPage(page);
  const customers = new CustomersPage(page);
  const customer = CustomerData.SEViewCustomer;

  // 1. Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // 2. Navigate
  await customers.gotoCustomers();

  // 3. Select customer
  await customers.selectCustomer(customer.customerName);

  // 4. Assert customer details
  await expect(await customers.verifyCustomerDisplayed()).toContainText(customer.expectedText);

  // 5. Optionally verify site details
  if (customer.siteName && customer.siteAddress) {
    await customers.selectSiteByName(customer.siteName);
    await customers.verifySiteAddress(customer.siteAddress);
  }
});
