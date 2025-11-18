import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';

test('TC_27 Validate Sites dropdown for each customer (data-driven)', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  await expect(page.getByLabel('Equipment')).toBeVisible();
  await equipment.navigateToEquipment();
  await expect(equipment.dataGrid).toBeVisible();

  // Add Equipment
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

  // Fill from JSON
  await page.locator('input[name="equipmentName"]').fill(equipmentData.newEquipment.name);
  await page.getByRole('combobox', { name: 'Select Equipment Type' }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.type }).click();
  await page.getByRole('combobox').filter({ hasText: /^$/ }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.family }).click();
  await page.locator('textarea[name="internalNotes"]').fill(equipmentData.newEquipment.notes);
  await page.getByRole('combobox', { name: equipmentData.newEquipment.status }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.status, exact: true }).click();

  // Wizard: provision step
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: equipmentData.provisionForm.buttonLabel }).click();
  await expect(page.getByRole('dialog')).toContainText(equipmentData.provisionForm.dialogTitle);

  // Iterate over each customer in customerSites json mapping
  for (const customerName of Object.keys(equipmentData.customerSites)) {
    // Select customer
    await page.getByRole('combobox', { name: equipmentData.provisionForm.customerDropdown }).click();
    await page.getByRole('option', { name: customerName }).click();

    // Now validate all sites for that customer
    await page.getByRole('combobox', { name: 'Select Site' }).click();
    for (const siteName of equipmentData.customerSites[customerName]) {
      await expect(page.getByRole('option', { name: siteName })).toBeVisible();
    }
    // Optionally select the first site to check selection
    await page.getByRole('option', { name: equipmentData.customerSites[customerName][0] }).click();
  }
});
