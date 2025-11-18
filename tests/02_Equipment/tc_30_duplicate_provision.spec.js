import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';

test('TC_30 Equipment: prevent duplicate provisioning (same serial)', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  // Login and navigate to Equipment grid
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await expect(page.getByLabel('Equipment')).toBeVisible();
  await equipment.navigateToEquipment();
  await expect(equipment.dataGrid).toBeVisible();

  // Open specific equipment
  await page.getByText(equipmentData.newEquipment.name).click();

  // Go to Provisions tab/section
  await page.locator('div').filter({ hasText: /^Provisions/i }).first().click();

  // Open Provision form
  await page.getByRole('button', { name: equipmentData.provisionForm.buttonLabel }).click();

  // Select customer and site
  const customerName = Object.keys(equipmentData.customerSites)[0];
  const siteName = equipmentData.customerSites[customerName][0];
  await page.getByRole('combobox', { name: equipmentData.provisionForm.customerDropdown }).click();
  await page.getByRole('option', { name: customerName }).click();
  await page.getByRole('combobox', { name: 'Select Site' }).click();
  await page.getByRole('option', { name: siteName }).click();

  // Enter duplicate serial number and select status
  await page.locator('input[name="serialNumber"]').fill(equipmentData.provisionForm.validSerialNumber);
  await page.getByRole('combobox', { name: equipmentData.provisionForm.provisionStatus }).click();
  await page.getByRole('option', { name: equipmentData.provisionForm.provisionStatus, exact: true }).click();

  // Attempt to Save
  await page.getByRole('button', { name: equipmentData.provisionForm.saveButton, exact: true }).click();

  // Assert duplicate error alert from JSON
  await expect(page.getByRole('alert')).toContainText(equipmentData.duplicateProvisionAlert);
});
