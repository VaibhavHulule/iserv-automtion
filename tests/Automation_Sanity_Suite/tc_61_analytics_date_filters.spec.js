import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { AnalyticsPage } from '../../pages/AnalyticsPage';
import analyticsData from '../../test-data/QA/AnalyticsData.json' assert { type: "json" };

test('TC_Analytics date filter', async ({ page }) => {
  const login = new LoginPage(page);
  const analytics = new AnalyticsPage(page);

  // Login steps
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // Wait for and click Analytics button
  await expect(page.getByRole('button', { name: analyticsData.analytics.analyticsText })).toBeVisible({ timeout: 10000 });
  await analytics.openAnalytics(analyticsData.analytics.analyticsText);

  // Wait for and click Reports button
  await expect(page.getByRole('button', { name: analyticsData.analytics.reportsText })).toBeVisible({ timeout: 10000 });
  await analytics.openReports(analyticsData.analytics.reportsText);

  // Wait for Select button, then open the date picker
  await expect(page.getByRole('button', { name: analyticsData.analytics.selectButtonName })).toBeVisible({ timeout: 10000 });
  await analytics.clickSelectButton(analyticsData.analytics.selectButtonName);

  // Wait for calendar dates to be visible before clicking
  await expect(page.getByText(analyticsData.analytics.firstDateText).nth(analyticsData.analytics.firstDateNth)).toBeVisible({ timeout: 10000 });
  await expect(page.getByText(analyticsData.analytics.secondDateText, { exact: true }).nth(analyticsData.analytics.secondDateNth)).toBeVisible({ timeout: 10000 });
  await analytics.pickDateRange(
    analyticsData.analytics.firstDateText,
    analyticsData.analytics.firstDateNth,
    analyticsData.analytics.secondDateText,
    analyticsData.analytics.secondDateNth
  );

  // Confirm date selection
  await expect(page.getByRole('button', { name: analyticsData.analytics.okButtonName })).toBeVisible({ timeout: 10000 });
  await analytics.confirmSelection(analyticsData.analytics.okButtonName);

  // Assert analytics content loads (optional, based on your dashboard)
  await expect(page.locator(analyticsData.analytics.rootSelector))
    .toContainText(analyticsData.analytics.analyticsPageText);
  await expect(page.locator(analyticsData.analytics.rootSelector))
    .toContainText(analyticsData.analytics.chartsHeaderText);
});