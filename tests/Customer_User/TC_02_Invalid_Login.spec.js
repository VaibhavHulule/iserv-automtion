import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('TC_02_CU Verify error on invalid credentials', async ({ page }) => {
    const login = new LoginPage(page);

    await login.gotoLoginPage();
    await login.loginCU(process.env.invalidSEUSERNAME, process.env.invalidPASSWORD);

    await expect(page.getByRole('alert')).toContainText('customer user not found');
});