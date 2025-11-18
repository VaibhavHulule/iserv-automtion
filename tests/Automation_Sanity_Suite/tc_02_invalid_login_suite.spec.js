import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('TC_02 Verify for the incorrect credentials (wrong username/password)', async({page})=>{

    const login = new LoginPage(page)

    await login.gotoLoginPage();
    await login.loginSE(process.env.invalidSEUSERNAME,process.env.invalidPASSWORD);

    await page.waitForTimeout(5000);
    await expect(page.getByRole('alert')).toContainText('Service Engineer/Manager not found');

});
