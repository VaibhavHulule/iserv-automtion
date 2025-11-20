import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { CustomersPage } from '../../pages/CustomersPage';
import { CustomerUsersPage } from '../../pages/CustomerUsersPage';
import CustomersData from '../../test-data/QA/CustomerUsersData.json';

test('TC_23 Validate unique username', async ({ page }) => {
  const login = new LoginPage(page);
  const customers = new CustomersPage(page);
  const users = new CustomerUsersPage(page);
  const data = CustomersData.AddCustomerUser;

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
  await customers.gotoCustomers();
  await users.gotoUsersTab();

  await users.startAddCustomerUser();
  await users.selectCustomer(data.customer);
  await users.fillFirstName(data.first_name);
  await users.fillLastName(data.last_name);
  await users.fillEmail(data.email);
  await users.fillPhone(data.phone);
  await users.selectStatus(data.status);
  await users.fillNotes(data.notes);
  await users.fillUsername(data.username); // Intentionally using existing username

  await users.saveCustomerUser();

  // Expect a unique username validation error alert/text.
  await expect(page.getByRole('alert')).toContainText(data.uniqueUsernameErrorMsg);
});
