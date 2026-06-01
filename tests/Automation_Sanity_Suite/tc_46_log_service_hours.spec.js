import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { ServiceReportsPage } from '../../pages/ServiceReportsPage.js';
import serviceReportsDataRaw from '../../test-data/QA/ServiceReportData.json';
const serviceReportsData = resolveTestData(serviceReportsDataRaw);

test('TC_Add Work Log Hours', async ({ page }) => {
  const login = new LoginPage(page);
  const sr = new ServiceReportsPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // Go to Service Reports
  await sr.openServiceReportsMenu(entity('serviceReport'));

  // Add Work Log
  await sr.clickAddWorkLog(serviceReportsData.addWorkLogHours.addWorkLogButton);

  // Fill in hours
  await sr.fillWorkLogHours(
    serviceReportsData.addWorkLogHours.hoursPlaceholder,
    serviceReportsData.addWorkLogHours.hoursValue
  );

  // Fill in description
  await sr.fillDescription(
    serviceReportsData.addWorkLogHours.descriptionTextbox,
    serviceReportsData.addWorkLogHours.description
  );

  // Save and close
  await sr.saveAndClose(serviceReportsData.addWorkLogHours.saveCloseButton);

  // Assert
  await expect(
    sr.getSuccessMessage(serviceReportsData.addWorkLogHours.alertRole)
  ).toContainText(serviceReportsData.addWorkLogHours.successMessage);
});
