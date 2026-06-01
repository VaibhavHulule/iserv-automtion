import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('TC_01 Verify login with valid admin username and password', async ({ page }) => {
  const login = new LoginPage(page);
  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);
  await login.closeShepherdIfPresent();
  await expect(page.locator('h5')).toContainText('Welcome back, John Doe');
});