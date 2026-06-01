import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { CustomerUsersPage } from '../../pages/CustomerUsersPage';
import CustomersData from '../../test-data/QA/CustomerUsersData.json';
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

test('TC_27 Add new customer user', async ({ page }) => {
  const login = new LoginPage(page);
  const users = new CustomerUsersPage(page);
  const data = CustomersData.AddCustomerUser;


  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME,process.env.PASSWORD);
  await login.closeShepherdIfPresent();

  // Navigate to Customers, then Users tab in customer dialog
  //await users.gotoCustomersTab();
  await users.gotoUsersTab(); // or customers.gotoUsersTabInCustomerDialog() if this navigation is inside CustomersPage

  await users.startAddCustomerUser();
  await users.selectCustomer(data.customer);
  await users.fillFirstName(data.first_name);
  await users.fillLastName(data.last_name);
  await users.fillEmail(data.email);
  await users.fillPhone(data.phone);
  await users.selectStatus(data.status);
  await users.fillNotes(data.notes);
  await users.fillUsername(data.username);
  await users.saveCustomerUser();
  //await users.waitForUserCreated();

  await expect(page.getByRole('alert')).toContainText('The Customer user has been created successfully');
  //await page.getByRole('button', { name: 'OK' }).click();
});
