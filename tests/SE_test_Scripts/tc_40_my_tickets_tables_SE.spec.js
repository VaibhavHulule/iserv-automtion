import { test, expect } from '@playwright/test';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { DashboardPage } from '../../pages/DashboardPage.js';
import dashboardDataRaw from '../../test-data/QA/DashboardData.json';
const dashboardData = resolveTestData(dashboardDataRaw);

test('TC_Navigate to My Tickets', async ({ page }) => {
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);

  // Login
   await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // Navigate to My tickets
  await dashboard.goToMyTickets(dashboardData.dashboard.ticketsTab);
});
