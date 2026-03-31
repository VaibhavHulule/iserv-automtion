import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';


test('TC_03_CU Verify user cannot log in with blank credentials', async({page})=>{

    const login = new LoginPage(page)

    await login.gotoLoginPage();
    await login.loginCU(process.env.blankSEUSERNAME,process.env.blankPASSWORD);

    await expect(page.getByRole('alert')).toContainText('Please enter both email and password.');
});