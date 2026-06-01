import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { ServiceReportsPage } from '../../pages/ServiceReportsPage.js';
import serviceReportsDataRaw from '../../test-data/QA/ServiceReportData.json';
const serviceReportsData = resolveTestData(serviceReportsDataRaw);

test('TC_31 Add Materials / Expenses Log to Service Report', async ({ page }) => {
  const login = new LoginPage(page);
  const sr = new ServiceReportsPage(page);

  // Use the addMaterialsLog block from your JSON
  const ml = serviceReportsData.addMaterialsLog;

  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // Open Service Reports and filter
  await sr.openServiceReportsMenu(entity('serviceReport'));
  await sr.clickFilterByText(ml.filterLocator, ml.filterText);

  // Open the relevant report
  await sr.openReportByTitle(ml.reportTitle);

  // Add materials/expenses log entry
  await sr.clickAddMaterialsLog(ml.addMaterialsLogButton);
  await sr.selectMaterial(ml.materialCombobox, ml.materialOption);
  await sr.fillMaterialQuantity(ml.quantityPlaceholder, ml.materialQuantity);
  await sr.fillLogDescription(ml.descriptionTextbox, ml.logDescription);
  await sr.clickSaveMaterialsLog(ml.saveButton);

  // Expect "Work Log added successfully!" confirmation message
  await expect(
    sr.getMaterialsLogSuccessMessage(ml.successSelector)
  ).toContainText(ml.successMessage);
});
