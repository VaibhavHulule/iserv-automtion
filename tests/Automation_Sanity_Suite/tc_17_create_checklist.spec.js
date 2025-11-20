import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ServiceHubPage } from '../../pages/ServicehubPage';
import { ChecklistPage } from '../../pages/ChecklistPage';
import ChecklistData from '../../test-data/QA/ChecklistData.json';

test('TC_17 Create checklist form', async ({ page }) => {
  const login = new LoginPage(page);
  const serviceHub = new ServiceHubPage(page);
  const checklist = new ChecklistPage(page);
  const form = ChecklistData.CreateChecklist;

  const username = process.env.SEUSERNAME;
  const password = process.env.PASSWORD;
  if (!username || !password) {
    throw new Error('SEUSERNAME and PASSWORD environment variables must be set for login.');
  }

  await login.gotoLoginPage();
  await login.loginSE(username, password);

  await serviceHub.goToServiceHub();

  await checklist.gotoChecklists();
  await checklist.startAddChecklist();
  await checklist.fillChecklistDetails({
    checklistName: form.checklistName,
    checklistDesc: form.checklistDesc,
    serviceType: form.serviceType,
    equipment: form.equipment
  });
  await checklist.fillFormSection({
    sectionTitle: form.sectionTitle,
    fieldLabel: form.fieldLabel,
    fieldHint: form.fieldHint
  });
  await checklist.saveForm();
  await checklist.waitForChecklistCreated();
  await expect(page.locator(checklist.successDialog)).toContainText(form.successMessage);
  await page.getByRole('button', { name: 'OK' }).click();
});
