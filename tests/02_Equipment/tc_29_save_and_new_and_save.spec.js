import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';

test('TC_29 Verify Save & New and Save buttons on Add New Provision form', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await expect(page.getByLabel('Equipment')).toBeVisible();
  await equipment.navigateToEquipment();
  await expect(equipment.dataGrid).toBeVisible();

  // Add Equipment button - robust locator with fallback
  let addClicked = false;
  const addButtonLocators = [
    page.getByRole('button', { name: '+ Equipment' }),
    page.getByRole('button', { name: 'Equipment' }),
    page.locator('button[aria-label*="Add"]')
  ];
  for (const btn of addButtonLocators) {
    if (await btn.count() && await btn.first().isVisible()) {
      await btn.first().click();
      addClicked = true;
      break;
    }
  }
  if (!addClicked) {
    const quickActionsBtn = page.getByRole('button', { name: 'Open Quick Actions' });
    if (await quickActionsBtn.count() && await quickActionsBtn.isVisible()) {
      await quickActionsBtn.click();
      for (const btn of addButtonLocators) {
        if (await btn.count() && await btn.first().isVisible()) {
          await btn.first().click();
          addClicked = true;
          break;
        }
      }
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

  // Navigate to Provision step
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByRole('button', { name: equipmentData.provisionForm.buttonLabel })).toBeVisible();
  await page.getByRole('button', { name: equipmentData.provisionForm.buttonLabel }).click();

  // --- TEST: Save & New ---
  const customerName = Object.keys(equipmentData.customerSites)[0];
  const siteName = equipmentData.customerSites[customerName][0];
  await page.getByRole('combobox', { name: equipmentData.provisionForm.customerDropdown }).click();
  await page.getByRole('option', { name: customerName }).click();
  await page.getByRole('combobox', { name: 'Select Site' }).click();
  await page.getByRole('option', { name: siteName }).click();
  await page.locator('input[name="serialNumber"]').fill(equipmentData.provisionForm.validSerialNumber);
  await page.getByRole('combobox', { name: equipmentData.provisionForm.provisionStatus }).click();
  await page.getByRole('option', { name: equipmentData.provisionForm.provisionStatus, exact: true }).click();
  await page.getByRole('button', { name: equipmentData.provisionForm.saveAndNewButton }).click();

  // Assert: Dialog reopened for new provision
  await expect(page.getByRole('dialog')).toContainText(equipmentData.provisionForm.dialogTitle);

  // Cancel and confirm
  await page.getByRole('button', { name: equipmentData.equipmentProvision.cancelButton }).click();
  if (await page.getByRole('button', { name: equipmentData.equipmentProvision.confirmButton }).count()) {
    await page.getByRole('button', { name: equipmentData.equipmentProvision.confirmButton }).click();
  }

  // --- TEST: Save (final provision) ---
  await page.getByText(equipmentData.provisionForm.buttonLabel).first().click();
  await page.getByRole('combobox', { name: equipmentData.provisionForm.customerDropdown }).click();
  await page.getByRole('option', { name: customerName }).click();
  await page.getByRole('combobox', { name: 'Select Site' }).click();
  await page.getByRole('option', { name: siteName }).click();
  await page.locator('input[name="serialNumber"]').fill(equipmentData.provisionForm.validSerialNumber.toLowerCase());
  await page.getByRole('combobox', { name: equipmentData.provisionForm.provisionStatus }).click();
  await page.getByRole('option', { name: equipmentData.provisionForm.provisionStatus, exact: true }).click();
  await page.getByRole('button', { name: equipmentData.provisionForm.saveButton, exact: true }).click();

  // Complete equipment creation
  await page.getByRole('button', { name: equipmentData.equipmentProvision.addNewButton }).click();

  // Assert equipment visible in list/dialog
  await page.getByText(equipmentData.newEquipment.name).first().click();
  await expect(page.getByRole('dialog')).toContainText(equipmentData.newEquipment.name);
});
