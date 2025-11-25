import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { AnalyticsPage } from '../../pages/AnalyticsPage.js';

test('Ticket analytics load', async ({ page }) => {
  const login = new LoginPage(page);
  const analytics = new AnalyticsPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);
  await analytics.openAnalytics();
  await analytics.openReports();
  await expect(page.getByText('My Tickets', { exact: true })).toBeVisible();


});
