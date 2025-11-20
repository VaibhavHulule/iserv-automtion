import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ServiceHubPage } from '../../pages/ServicehubPage';
import { ProductsPage } from '../../pages/ProductsPage';
import ProductData from '../../test-data/QA/ProductsData.json';

test('TC_15 Add expense item', async ({ page }) => {
  const login = new LoginPage(page);
  const serviceHub = new ServiceHubPage(page);
  const products = new ProductsPage(page);
  const expense = ProductData.AddExpenseItem;

  const username = process.env.SEUSERNAME;
  const password = process.env.PASSWORD;
  if (!username || !password) {
    throw new Error('SEUSERNAME and PASSWORD environment variables must be set for login.');
  }

  await login.gotoLoginPage();
  await login.loginSE(username, password);

  await serviceHub.goToServiceHub();
  await products.gotoExpenseItems(); // new navigation
  await products.fillExpenseItemForm(expense);
  await products.submitScopeItem(); // Submit
  await products.waitForScopeItemCreated();

  await expect(page.locator(products.successMessageContainer)).toContainText(expense.successMessage);
  await products.confirmSuccess();
});
