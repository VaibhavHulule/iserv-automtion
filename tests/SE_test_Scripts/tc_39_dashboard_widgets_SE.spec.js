import { test, expect } from '@playwright/test';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { DashboardPage } from '../../pages/DashboardPage.js';
import notificationsDataRaw from '../../test-data/QA/DashboardData.json';
const notificationsData = resolveTestData(notificationsDataRaw);

test('TC_Notifications Menu Open/Close', async ({ page }) => {
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // Open notifications menu
  await dashboard.openNotificationsMenu(
    notificationsData.notifications.menuLabel,
    notificationsData.notifications.menuButtonRole
  );

  // Switch to "All" tab
  await dashboard.switchToAllTab(notificationsData.notifications.allTab);

  // Close notifications panel
  await dashboard.closeNotifications(notificationsData.notifications.closeButton);

  // Optionally, assert notifications panel closed
  // await expect(page.getByRole('dialog', { name: /Notifications/i })).not.toBeVisible();
});
