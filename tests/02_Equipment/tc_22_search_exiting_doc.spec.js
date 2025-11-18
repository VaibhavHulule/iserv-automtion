import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';

test('TC_22 Validate search on Existing Documents tab', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await expect(page.getByLabel('Equipment')).toBeVisible();
  await equipment.navigateToEquipment();
  await expect(equipment.dataGrid).toBeVisible();

  // Add Equipment (robust locator)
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

  // Fill equipment details from JSON
  await page.locator('input[name="equipmentName"]').fill(equipmentData.newEquipment.name);
  await page.getByRole('combobox', { name: 'Select Equipment Type' }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.type }).click();
  await page.getByRole('combobox').filter({ hasText: /^$/ }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.family }).click();
  await page.locator('textarea[name="internalNotes"]').fill(equipmentData.newEquipment.notes);
  await page.getByRole('combobox', { name: equipmentData.newEquipment.status }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.status, exact: true }).click();

  // Navigate to Documents wizard step
  await page.getByRole('button', { name: 'Next' }).click();

  // Open Existing Documents panel
  await page.getByRole('button', { name: 'Documents' }).click();

  // Search for a specific document using search field from JSON
  await page.getByRole('textbox', { name: equipmentData.documentSearch.searchPlaceholder }).fill(equipmentData.documentSearch.searchKeyword);
  await page.getByRole('textbox', { name: equipmentData.documentSearch.searchPlaceholder }).press('Enter');

  // Verify search result contains the searched document
  await expect(page.getByRole('gridcell', { name: 'View Document Details' })).toBeVisible();
  await page.getByLabel('View Document Details').click();
  await expect(page.getByLabel('View Document Details')).toContainText(equipmentData.documentSearch.expectedResult);
});
