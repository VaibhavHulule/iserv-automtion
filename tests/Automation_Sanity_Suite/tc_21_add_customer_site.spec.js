import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { CustomersPage } from '../../pages/CustomersPage';
import CustomersData from '../../test-data/QA/CustomersData.json';

test('TC_21 Add customer site', async ({ page }) => {
  const login = new LoginPage(page);
  const customers = new CustomersPage(page);
  const site = CustomersData.AddCustomerSite;

  const username = process.env.SEUSERNAME;
  const password = process.env.PASSWORD;
  if (!username || !password) {
    throw new Error('SEUSERNAME and PASSWORD environment variables must be set for login.');
  }

  await login.gotoLoginPage();
  await login.loginSE(username, password);

  await customers.gotoCustomers();
  await customers.startEditCustomer(1);
  await customers.nextToSitesSection();
  await customers.addCustomerSite();
  await customers.fillSiteFields(site);
  await customers.saveSite();
 const customerDialog = page.getByRole('dialog').filter({ hasText: 'Editing Customer:' });
await expect(customerDialog).toContainText(site.site_name);


});
