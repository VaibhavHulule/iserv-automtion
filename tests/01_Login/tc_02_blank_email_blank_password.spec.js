import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';


test('Verify login with valid admin username and password', async({page})=>{

    const login = new LoginPage(page)

    await login.gotoLoginPage();
    await login.loginSE(process.env.blankSEUSERNAME,process.env.blankPASSWORD);
    await page.waitForTimeout(5000);
    await expect(page.getByRole('alert')).toContainText('Please enter both email and password.');

});