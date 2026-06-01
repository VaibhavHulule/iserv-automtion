import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { ServiceReportsPage } from '../../pages/ServiceReportsPage.js';
import serviceReportsDataRaw from '../../test-data/QA/ServiceReportData.json';
const serviceReportsData = resolveTestData(serviceReportsDataRaw);

test('TC 11 Update Service Report', async ({ page }) => {
    const login = new LoginPage(page);
    const sr = new ServiceReportsPage(page);
  
    await login.gotoLoginPage();
    await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);
  
    // Open Service Reports and filter
    await sr.openServiceReportsMenu(entity('serviceReport'));

    await sr.searchAndEditServiceReport(
        serviceReportsData.addWorkLog.reportTitle,
        serviceReportsData.addWorkLog.updatedTitle
      );
      await sr.openReportByTitle(serviceReportsData.addWorkLog.updatedTitle);

      await expect(
        page.getByText(serviceReportsData.addWorkLog.updatedTitle).first()
      ).toBeVisible();

});
  