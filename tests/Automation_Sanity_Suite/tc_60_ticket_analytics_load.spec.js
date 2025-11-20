import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { AnalyticsPage } from '../../pages/AnalyticsPage';
import analyticsData from '../../test-data/QA/AnalyticsData.json';

test('TC_60 Verify ticket analytics load', async ({ page }) => {
  const login = new LoginPage(page);
  const analytics = new AnalyticsPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // Open Analytics section
  await analytics.openAnalytics(analyticsData.analytics.analyticsLabel, analyticsData.analytics.analyticsText);

  // Open Reports tab/page
  await analytics.openReports(analyticsData.analytics.reportsLabel, analyticsData.analytics.reportsText);

  // Wait for charts (choose the most stable selector for your environment)
// Wait for a stable metric/heading that only appears if charts loaded
await expect(
  page.getByRole('heading', { 
    name: analyticsData.analytics.chartLoadedHeading, 
    level: analyticsData.analytics.chartLoadedHeadingLevel 
  })
).toBeVisible({ timeout: 15000 });

// Optionally, can wait for more than one metric if relevant

  // Verifications
  await expect(analytics.getRootContainer(analyticsData.analytics.rootSelector))
    .toContainText(analyticsData.analytics.analyticsPageText);
  await expect(analytics.getRootContainer(analyticsData.analytics.rootSelector))
    .toContainText(analyticsData.analytics.chartsHeaderText);
});
