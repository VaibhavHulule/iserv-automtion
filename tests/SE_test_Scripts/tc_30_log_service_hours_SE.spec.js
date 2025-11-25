import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { ServiceReportsPage } from '../../pages/ServiceReportsPage.js';
import serviceReportsData from '../../test-data/QA/ServiceReportData.json' assert { type: "json" };

test('TC_Add Materials/Expenses Log', async ({ page }) => {
  const login = new LoginPage(page);
  const sr = new ServiceReportsPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // Go to Service Reports
  await sr.openServiceReportsMenu(serviceReportsData.addMaterialsToExistingReport.menuLabel);

  // Optionally click the filter/tab if your flow requires it:
  // await sr.clickFilterByText(serviceReportsData.addMaterialsToExistingReport.filterText);

  // Open the relevant service report
  await sr.openReportByTitle(serviceReportsData.addMaterialsToExistingReport.reportTitle);

  // Click "Log Material/Expense"
  await sr.clickAddMaterialsExpenses(
    serviceReportsData.addMaterialsToExistingReport.addMaterialsButton
    // Optionally, add an index if needed: , serviceReportsData.addMaterialsToExistingReport.materialsButtonIndex ?? 0
  );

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

  // Fill in description
  await sr.fillDescription(
    serviceReportsData.addMaterialsToExistingReport.descriptionTextbox,
    serviceReportsData.addMaterialsToExistingReport.description
  );

  // Save and close
  await sr.saveAndClose(serviceReportsData.addMaterialsToExistingReport.saveCloseButton);

  // Assert
  await expect(
    sr.getSuccessMessageInRoot(serviceReportsData.addMaterialsToExistingReport.rootLocator)
  ).toContainText(serviceReportsData.addMaterialsToExistingReport.successMessage);
});
