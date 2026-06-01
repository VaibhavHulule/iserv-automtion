import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { ServiceReportsPage } from '../../pages/ServiceReportsPage.js';
import serviceReportsDataRaw from '../../test-data/QA/ServiceReportData.json';
const serviceReportsData = resolveTestData(serviceReportsDataRaw);

test('TC_Add Materials To Existing Service Report', async ({ page }) => {
  const login = new LoginPage(page);
  const sr = new ServiceReportsPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // Go to Service Reports
  await sr.openServiceReportsMenu(entity('serviceReport'));

  // Click filter (All 8)
  await sr.clickFilterByText(
    serviceReportsData.addMaterialsToExistingReport.filterLocator,
    serviceReportsData.addMaterialsToExistingReport.filterText
  );

  // Open existing report by title
  await sr.openReportByTitle(serviceReportsData.addMaterialsToExistingReport.reportTitle);

  // Add Materials / Expenses Log
  await sr.clickAddMaterialsExpenses(serviceReportsData.addMaterialsToExistingReport.addMaterialsButton);

  // Select Item
  await sr.selectExpenseItem(
    serviceReportsData.addMaterialsToExistingReport.itemCombobox,
    serviceReportsData.addMaterialsToExistingReport.itemOption
  );

  // Fill Quantity
  await sr.fillExpenseQuantity(
    serviceReportsData.addMaterialsToExistingReport.quantityPlaceholder,
    serviceReportsData.addMaterialsToExistingReport.quantityValue
  );

  // Fill Description
  await sr.fillDescription(
    serviceReportsData.addMaterialsToExistingReport.descriptionTextbox,
    serviceReportsData.addMaterialsToExistingReport.description
  );

  // Save and Close
  await sr.saveAndClose(serviceReportsData.addMaterialsToExistingReport.saveCloseButton);

  // Assert success message in root
  await expect(
    sr.getSuccessMessageInRoot(serviceReportsData.addMaterialsToExistingReport.rootLocator)
  ).toContainText(serviceReportsData.addMaterialsToExistingReport.successMessage);
});
