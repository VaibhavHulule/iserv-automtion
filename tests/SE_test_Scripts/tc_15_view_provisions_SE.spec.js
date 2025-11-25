import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProvisionsPage } from '../../pages/ProvisionsPage';

test('TC_View_Provisions_SE', async ({ page }) => {
  const login = new LoginPage(page);
  const provisions = new ProvisionsPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);
  await provisions.navigateToProvisions();

  // Wait until the provisions grid/table is visible
  await page.waitForSelector(provisions.dataGrid, { state: 'visible', timeout: 10000 });

  // Optionally, assert grid presence
  await expect(page.locator(provisions.dataGrid)).toBeVisible();
});
