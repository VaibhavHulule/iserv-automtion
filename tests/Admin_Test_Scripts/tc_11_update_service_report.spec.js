import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { ServiceReportsPage } from '../../pages/ServiceReportsPage.js';
import serviceReportsData from '../../test-data/QA/ServiceReportData.json' assert { type: "json" };

test('TC 11 Update Service Report', async ({ page }) => {
    const login = new LoginPage(page);
    const sr = new ServiceReportsPage(page);
  
    await login.gotoLoginPage();
    await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);
  
    // Open Service Reports and filter
    await sr.openServiceReportsMenu(serviceReportsData.addWorkLog.menuLabel);

    await sr.searchAndEditServiceReport(
        serviceReportsData.addWorkLog.reportTitle,
        serviceReportsData.addWorkLog.updatedTitle
      );
      await sr.openReportByTitle(serviceReportsData.addWorkLog.updatedTitle);

      await expect(
        page.getByText(serviceReportsData.addWorkLog.updatedTitle).first()
      ).toBeVisible();

});
  