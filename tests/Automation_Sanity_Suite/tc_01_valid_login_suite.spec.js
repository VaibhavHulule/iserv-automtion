import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';


test('TC_01 Verify login with valid admin username and password', async({page})=>{

    const login = new LoginPage(page)

    await login.gotoLoginPage();
    await login.loginSE(process.env.SEUSERNAME,process.env.PASSWORD);
    await page.waitForTimeout(5000);
    //await login.shephardJsClose();
    await login.closeShepherdIfPresent();
    await expect(page.locator('h5')).toContainText('Welcome back, John Doe');
});