import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('TC_01_SE Verify login with valid Service Engineer username and password', async ({ page }) => {
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.loginServiceEngineer(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);
    await page.waitForTimeout(5000);
    await expect(page.locator('h5')).toContainText('Welcome back, Carlos Silva');
});
