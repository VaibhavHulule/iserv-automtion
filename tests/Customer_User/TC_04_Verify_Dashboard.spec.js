import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { LoginPage } from '../../pages/LoginPage';

test("TC_04_CU Verify Dashboard loads after login", async({page}) => {
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.loginCU(process.env.CUUSERNAME, process.env.PASSWORD);

    await expect(page.locator('h6', { hasText: 'My Summary' })).toBeVisible();
    await expect(page.locator('h6', { hasText: entity('ticket', 'myTicketsHeading') })).toBeVisible();
    await expect(page.locator('h6', { hasText: 'My Appointments' })).toBeVisible();
});