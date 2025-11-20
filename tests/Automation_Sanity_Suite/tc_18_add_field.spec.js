import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ServiceHubPage } from '../../pages/ServicehubPage';
import { ChecklistPage } from '../../pages/ChecklistPage';
import ChecklistData from '../../test-data/QA/ChecklistData.json';

test('TC_18 Update checklist form - Add field', async ({ page }) => {
  const login = new LoginPage(page);
  const serviceHub = new ServiceHubPage(page);
  const checklist = new ChecklistPage(page);
  const update = ChecklistData.UpdateChecklist;

  const username = process.env.SEUSERNAME;
  const password = process.env.PASSWORD;
  if (!username || !password) {
    throw new Error('SEUSERNAME and PASSWORD environment variables must be set for login.');
  }

  await login.gotoLoginPage();
  await login.loginSE(username, password);

  await serviceHub.goToServiceHub();
  await checklist.gotoChecklists();

  // Open the checklist for editing (click Actions button)
  await checklist.openChecklistActions(update.actionIndex);
  await checklist.clickNext();

  // Add a new field
  await checklist.addField();
  await checklist.selectFieldType(update.fieldIndex, update.fieldType);
  await checklist.fillNewField({
    fieldIndex: update.fieldIndex,
    label: update.fieldLabel,
    hint: update.fieldHint
  });

  // Update and assert
  await checklist.updateForm();
  await checklist.waitForFormUpdated();
  await expect(page.locator(checklist.successDialog)).toContainText(update.successMessage);
  await page.getByRole('button', { name: 'OK' }).click();
});
