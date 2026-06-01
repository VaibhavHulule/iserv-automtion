import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { CustomersPage } from '../../pages/CustomersPage';
import { CustomerUsersPage } from '../../pages/CustomerUsersPage';
import CustomersData from '../../test-data/QA/CustomerUsersData.json';

test('TC 30 Delete customer user', async ({ page }) => {
  const login = new LoginPage(page);
  const customers = new CustomersPage(page);
  const users = new CustomerUsersPage(page);
  const data = CustomersData.editCustomerUser;

  if (!data) {
    throw new Error('AddCustomerUser data is undefined. Check your JSON file and key spelling.');
  }

  const username = process.env.SEUSERNAME;
  const password = process.env.PASSWORD;
  if (!username || !password) {
    throw new Error('SEUSERNAME and PASSWORD environment variables must be set for login.');
  }

  await login.gotoLoginPage();
  await login.loginSE(username, password);

  // Navigate to Customers, then Users tab in customer dialog
;
  await users.gotoUsersTab();

  await users.deleteCustomerUser(data.searchUser); 
await page.getByRole('button', { name: 'Delete', exact: true }).click();

await page.getByRole('button', { name: 'OK' }).click();
});
