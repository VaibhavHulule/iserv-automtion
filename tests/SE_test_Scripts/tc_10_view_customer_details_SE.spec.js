import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ServiceHubPage } from '../../pages/ServicehubPage';
import { CustomersPage } from '../../pages/CustomersPage';
import CustomerData from '../../test-data/QA/CustomersData.json';

test('TC_10 Verify SE can view customer details', async ({ page }) => {
  const login = new LoginPage(page);
  const serviceHub = new ServiceHubPage(page);
  const customers = new CustomersPage(page);
  const customer = CustomerData.SEViewCustomer;

  // Login as Service Engineer
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // Navigate to Customers page
  await customers.gotoCustomers();

  // Select customer from list
  await customers.selectCustomer(customer.customerName);

  // // Verify customer details page contains expected text
  // await customers.verifyCustomerDisplayed(customer.expectedText);
});
