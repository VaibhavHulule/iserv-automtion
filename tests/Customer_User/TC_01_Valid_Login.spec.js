import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test("TC_01_CU Verify successful login for customer user", async({page}) => {
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.loginCU(process.env.CUUSERNAME, process.env.PASSWORD);
    await expect(page.locator('h5')).toContainText('Welcome back, Alice Smith');
});