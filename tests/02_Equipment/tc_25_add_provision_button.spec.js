import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';

test('TC_25 Validate Add Provision button opens form', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await expect(page.getByLabel('Equipment')).toBeVisible();
  await equipment.navigateToEquipment();
  await expect(equipment.dataGrid).toBeVisible();

  // Add Equipment using robust locator
  const addButtonLocators = [
    page.getByRole('button', { name: '+ Equipment' }),
    page.getByRole('button', { name: 'Equipment' }),
    page.locator('button[aria-label*="Add"]')
  ];
  let addClicked = false;
  for (const btn of addButtonLocators) {
    if (await btn.count() && await btn.first().isVisible()) {
      await btn.first().click();
      addClicked = true;
      break;
    }
  }
  if (!addClicked) throw new Error('Add Equipment button not found or visible.');

  // Fill equipment details from JSON (not hardcoded)
  await page.locator('input[name="equipmentName"]').fill(equipmentData.newEquipment.name);
  await page.getByRole('combobox', { name: 'Select Equipment Type' }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.type }).click();
  await page.getByRole('combobox').filter({ hasText: /^$/ }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.family }).click();
  await page.locator('textarea[name="internalNotes"]').fill(equipmentData.newEquipment.notes);
  await page.getByRole('combobox', { name: equipmentData.newEquipment.status }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.status, exact: true }).click();

  // Navigate through wizard to Customer Provision step
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: 'Next' }).click();

  // Click "New Provision" button using JSON data
  await page.getByRole('button', { name: equipmentData.provisionForm.buttonLabel }).click();

  // Assert the dialog opens, using title from JSON
  await expect(page.getByRole('dialog')).toContainText(equipmentData.provisionForm.dialogTitle);
});
