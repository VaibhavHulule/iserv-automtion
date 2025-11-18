import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';

test('TC_28 Validate Serial Number input field and confirmation dialog (data-driven)', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  await expect(page.getByLabel('Equipment')).toBeVisible();
  await equipment.navigateToEquipment();
  await expect(equipment.dataGrid).toBeVisible();

  // Try multiple locators for Add Equipment button, fallback to Quick Actions if needed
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

  // Fill equipment form fields using JSON
  await page.locator('input[name="equipmentName"]').fill(equipmentData.newEquipment.name);
  await page.getByRole('combobox', { name: 'Select Equipment Type' }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.type }).click();
  await page.getByRole('combobox').filter({ hasText: /^$/ }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.family }).click();
  await page.locator('textarea[name="internalNotes"]').fill(equipmentData.newEquipment.notes);
  await page.getByRole('combobox', { name: equipmentData.newEquipment.status }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.status, exact: true }).click();

  // Wizard navigation to Provision step
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: 'Next' }).click();

  // Wait for the New Provision button to be visible in the current step, then click
  await expect(page.getByRole('button', { name: equipmentData.provisionForm.buttonLabel })).toBeVisible();
  await page.getByRole('button', { name: equipmentData.provisionForm.buttonLabel }).click();

  // Select customer and site from JSON
  const customerName = Object.keys(equipmentData.customerSites)[0];
  const siteName = equipmentData.customerSites[customerName][0];
  await page.getByRole('combobox', { name: equipmentData.provisionForm.customerDropdown }).click();
  await page.getByRole('option', { name: customerName }).click();
  await page.getByRole('combobox', { name: 'Select Site' }).click();
  await page.getByRole('option', { name: siteName }).click();

  // Validation: Leave Serial Number blank and check required field alert
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText(equipmentData.requiredFieldAlert);

  // Fill valid Serial Number and Save
  const validSerial = equipmentData.provisionForm.validSerialNumber;
  await page.locator('input[name="serialNumber"]').fill(validSerial);
  await page.getByRole('button', { name: 'Save', exact: true }).click();

  // <<< FIX: Click the final action to trigger the confirmation modal >>>
  await page.getByRole('button', { name: 'Add New Equipment' }).click();

  // Now assert the confirmation dialog contains exactly the success string
  const confirmationText = equipmentData.serialNumberConfirmationFormat
    .replace('{serial}', validSerial)
    .replace('{site}', siteName);

  // Prefer a specific, unique selector for modal content (adjust if needed)
  await expect(page.locator(`text=${confirmationText}`)).toBeVisible();
  // Or, if SweetAlert2, use:
  // await expect(page.locator('#swal2-html-container')).toContainText(confirmationText);

});
