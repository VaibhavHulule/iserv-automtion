import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { ServiceReportsPage } from '../../pages/ServiceReportsPage.js';
import serviceReportsDataRaw from '../../test-data/QA/ServiceReportData.json';
const serviceReportsData = resolveTestData(serviceReportsDataRaw);

test('TC_29 Create Time & Material Service Report', async ({ page }) => {
  const login = new LoginPage(page);
  const sr = new ServiceReportsPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  await sr.openServiceReportsMenu(entity('serviceReport'));

  await sr.clickCreateServiceReport(entity('serviceReport', 'createButton'));

  await sr.selectReportType(
    serviceReportsData.createTimeMaterialServiceReport.reportTypeCombobox,
    serviceReportsData.createTimeMaterialServiceReport.reportTypeOption
  );

  await sr.fillReportName(
    serviceReportsData.createTimeMaterialServiceReport.nameTextbox,
    serviceReportsData.createTimeMaterialServiceReport.reportName
  );

  await sr.pickDate(
    serviceReportsData.createTimeMaterialServiceReport.chooseDateButton,
    serviceReportsData.createTimeMaterialServiceReport.dateGridcell
  );

  await sr.selectTicket(
    serviceReportsData.createTimeMaterialServiceReport.ticketCombobox,
    serviceReportsData.createTimeMaterialServiceReport.ticketOption
  );

  await sr.fillDescription(
    serviceReportsData.createTimeMaterialServiceReport.descriptionTextbox,
    serviceReportsData.createTimeMaterialServiceReport.description
  );

  await sr.save(serviceReportsData.createTimeMaterialServiceReport.saveButton);

  await expect(
  page.getByText(serviceReportsData.createTimeMaterialServiceReport.reportName, { exact: true })
).toBeVisible();

});
