import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';

test('TC_19 Validate mandatory markings and validation messages on Add New Document page', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  // Login and navigate to Equipment
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await expect(page.getByLabel('Equipment')).toBeVisible();
  await equipment.navigateToEquipment();
  await expect(equipment.dataGrid).toBeVisible();

  // Open Add Equipment (use robust strategy for add button)
  const addButtonLocators = [
    page.getByRole('button', { name: '+ Equipment' }),
    page.getByRole('button', { name: 'Equipment' }),
    page.locator('button[aria-label*="Add"]'),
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

  // Fill all equipment details using JSON data to get to document step
  await page.locator('input[name="equipmentName"]').fill(equipmentData.newEquipment.name);
  await page.getByRole('combobox', { name: 'Select Equipment Type' }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.type }).click();
  await page.getByRole('combobox').filter({ hasText: /^$/ }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.family }).click();
  await page.locator('textarea[name="internalNotes"]').fill(equipmentData.newEquipment.notes);
  await page.getByRole('combobox', { name: equipmentData.newEquipment.status }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.status, exact: true }).click();

  // Go to Add New Document wizard step
  await page.getByRole('button', { name: 'Next' }).click();

  // Do not fill mandatory document fields, try to upload or proceed
  await page.getByRole('button', { name: 'Document', exact: true }).click();
  await page.getByRole('button', { name: 'Upload', exact: true }).click();

  // Assert that the validation message is shown, using JSON for error text
  await expect(page.getByRole('alert')).toContainText(equipmentData.requiredFieldAlert);
});
