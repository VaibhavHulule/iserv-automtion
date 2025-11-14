import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';


test('Validate email/username with uppercase characters', async({page})=>{

    const login = new LoginPage(page)

    await login.gotoLoginPage();
    await login.loginSE(process.env.UPPERCASE_SEUSERNAME,process.env.PASSWORD);
    await page.waitForTimeout(5000);
    await expect(page.locator('h5')).toContainText('Welcome back, John Doe');

});