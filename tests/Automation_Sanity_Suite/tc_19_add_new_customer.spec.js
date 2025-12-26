import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { CustomersPage } from '../../pages/CustomersPage';
import CustomersData from '../../test-data/QA/CustomersData.json';

test('TC_19 Add new customer', async ({ page }) => {
  const login = new LoginPage(page);
  const customers = new CustomersPage(page);
  const data = CustomersData.AddCustomer;

  const username = process.env.SEUSERNAME;
  const password = process.env.PASSWORD;
  if (!username || !password) {
    throw new Error('SEUSERNAME and PASSWORD environment variables must be set for login.');
  }

  await login.gotoLoginPage();
  await login.loginSE(username, password);
  await login.closeShepherdIfPresent();

  await customers.gotoCustomers();
  await customers.startAddCustomer();
  await customers.fillRequiredFields(data);

  // Complete stepper navigation: three "Next" buttons, then submit
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: /Add New Customer|Next/ }).click(); // Handles multi-step

  await customers.waitForCustomerCreated();
  await expect(page.locator(customers.successDialog)).toContainText(data.successMessage);
  await page.getByRole('button', { name: 'OK' }).click();
});
