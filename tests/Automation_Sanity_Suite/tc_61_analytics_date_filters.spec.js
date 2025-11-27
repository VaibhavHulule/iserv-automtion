import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { AnalyticsPage } from '../../pages/AnalyticsPage';
import analyticsData from '../../test-data/QA/AnalyticsData.json' assert { type: "json" };

test('TC_Analytics Date Filter Basic', async ({ page }) => {
  const login = new LoginPage(page);
  const analytics = new AnalyticsPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // Click Analytics button
  await analytics.openAnalytics(analyticsData.analytics.analyticsButtonName);

  await analytics.openReports();

  // Click Select (open date picker)
  await analytics.openDatePicker(analyticsData.analytics.selectButtonName);

  // Pick the first date
  await analytics.pickFirstDate(
    analyticsData.analytics.firstDateLabel,
    analyticsData.analytics.firstDateText
  );

  // Pick the second date
  await analytics.pickSecondDate(
    analyticsData.analytics.secondDateText,
    analyticsData.analytics.secondDateNth
  );

  // Confirm selection
  await analytics.confirmSelection(analyticsData.analytics.okButtonName);

  // Assert that the date range is displayed
await expect(page.getByText('11/27/2025 - 12/31/2025', { exact: true })).toBeVisible({ timeout: 10000 });


  // Optionally, add assertions for date picker close, chart load, etc.
});
