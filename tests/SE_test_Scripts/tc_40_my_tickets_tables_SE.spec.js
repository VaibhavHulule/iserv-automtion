import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { DashboardPage } from '../../pages/DashboardPage.js';
import dashboardData from '../../test-data/QA/DashboardData.json' assert { type: "json" };

test('TC_Navigate to My Tickets', async ({ page }) => {
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);

  // Login
   await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // Navigate to My tickets
  await dashboard.goToMyTickets(dashboardData.dashboard.ticketsTab);
});
