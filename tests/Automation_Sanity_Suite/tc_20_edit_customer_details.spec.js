import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { CustomersPage } from '../../pages/CustomersPage';
import CustomersData from '../../test-data/QA/CustomersData.json';

test('TC_20 Edit customer details', async ({ page }) => {
  const login = new LoginPage(page);
  const customers = new CustomersPage(page);
  const data = CustomersData.EditCustomer;

  const username = process.env.SEUSERNAME;
  const password = process.env.PASSWORD;
  if (!username || !password) {
    throw new Error('SEUSERNAME and PASSWORD environment variables must be set for login.');
  }

  await login.gotoLoginPage();
  await login.loginSE(username, password);

  await customers.gotoCustomers();
  await customers.startEditCustomer(1); // Edit the second customer (index can be changed)

  await customers.fillRequiredFields(data);
  await customers.completeEditStepper(3, 'Update Customer');

  await customers.waitForCustomerUpdated();
  await expect(page.locator(customers.successDialog)).toContainText(data.successMessage);
  await page.getByRole('button', { name: 'OK' }).click();
});
