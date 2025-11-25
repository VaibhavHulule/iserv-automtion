import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { ServiceReportsPage } from '../../pages/ServiceReportsPage.js';
import serviceReportsData from '../../test-data/QA/ServiceReportData.json' assert { type: "json" };

test('TC_Submit Service Report for Approval', async ({ page }) => {
  const login = new LoginPage(page);
  const sr = new ServiceReportsPage(page);

  await login.gotoLoginPage();
   await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // Open menu and filter
  await sr.openServiceReportsMenu(serviceReportsData.submitServiceReport.menuLabel);
  await sr.clickFilterByText(
    serviceReportsData.submitServiceReport.filterLocator,
    serviceReportsData.submitServiceReport.filterText
  );

  // Open report
  await sr.openReportByTitle(serviceReportsData.submitServiceReport.reportTitle);

  // Signature (canvas click)
  await sr.canvasClicks(serviceReportsData.submitServiceReport.canvasClicks);

  // Submit for approval
  await sr.submitForApproval(serviceReportsData.submitServiceReport.submitButton);

  await expect(
    sr.getSuccessMessage(serviceReportsData.submitServiceReport.alertRole)
  ).toContainText(serviceReportsData.submitServiceReport.successMessage);
});
