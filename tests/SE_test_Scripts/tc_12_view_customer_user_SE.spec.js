import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { CustomerUsersPage } from '../../pages/CustomerUsersPage';
import CustomerUserData from '../../test-data/QA/CustomerUsersData.json';

test('TC_Verify_Customer_User_SE', async ({ page }) => {
  const login = new LoginPage(page);
  const customerUsers = new CustomerUsersPage(page);
  const expectedUserFullName = CustomerUserData.expectedUserFullName;

  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  await customerUsers.gotoCustomersTab();
  await customerUsers.gotoUsersTab();
  await customerUsers.waitForUsersTable();

  // await customerUsers.verifyUserExists(expectedUserFullName);
});
