import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { ServiceReportsPage } from '../../pages/ServiceReportsPage.js';
import serviceReportsDataRaw from '../../test-data/QA/ServiceReportData.json';
const serviceReportsData = resolveTestData(serviceReportsDataRaw);

test('TC_30 Add Work Log Hours to Service Report', async ({ page }) => {
  const login = new LoginPage(page);
  const sr = new ServiceReportsPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // Open Service Reports and filter
  await sr.openServiceReportsMenu(entity('serviceReport'));
  await sr.clickFilterByText(serviceReportsData.addWorkLog.filterLocator, serviceReportsData.addWorkLog.filterText);

  // Open the relevant report
  await sr.openReportByTitle(serviceReportsData.addWorkLog.reportTitle);

  // Add work log entry
  await sr.clickAddWorkLog(serviceReportsData.addWorkLog.addWorkLogButton);
  await sr.fillWorkHours(serviceReportsData.addWorkLog.hoursPlaceholder, serviceReportsData.addWorkLog.workHours);
  await sr.fillWorkLogDescription(serviceReportsData.addWorkLog.descriptionTextbox, serviceReportsData.addWorkLog.workLogDescription);
  await sr.clickSaveWorkLog(serviceReportsData.addWorkLog.saveButton);

  // Expect "Work Log added successfully!" confirmation message
  await expect(
    sr.getWorkLogSuccessMessage(serviceReportsData.addWorkLog.successSelector)
  ).toContainText(serviceReportsData.addWorkLog.successMessage);
});
