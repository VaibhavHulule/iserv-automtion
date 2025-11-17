import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';

test('TC_20 Validate Document Attachment Type Dropdown and Mandatory Behavior', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await expect(page.getByLabel('Equipment')).toBeVisible();
  await equipment.navigateToEquipment();
  await expect(equipment.dataGrid).toBeVisible();

  // Add Equipment with valid fields
  const addButtonLocators = [
    page.getByRole('button', { name: '+ Equipment' }),
    page.getByRole('button', { name: 'Equipment' }),
    page.locator('.MuiToolbar-root').first(),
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

  await page.locator('input[name="equipmentName"]').fill(equipmentData.newEquipment.name);
  await page.getByRole('combobox', { name: 'Select Equipment Type' }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.type }).click();
  await page.getByRole('combobox').filter({ hasText: /^$/ }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.family }).click();
  await page.locator('textarea[name="internalNotes"]').fill('New conveyor');
  await page.getByRole('combobox', { name: 'Active' }).click();
  await page.getByRole('option', { name: 'Active', exact: true }).click();

  // Proceed to document step
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: 'Document', exact: true }).click();

  // Fill other document mandatory fields
  await page.getByRole('combobox', { name: 'Select Category' }).click();
  await page.getByRole('option', { name: 'User Manuals' }).click();
  await page.locator('input[name="title"]').fill('user document');
  await page.locator('.jodit-wysiwyg').fill('this is reference document');
  await page.getByRole('combobox', { name: 'Public' }).click();
  await page.getByRole('option', { name: 'Public' }).click();
  await page.locator('textarea[name="internalNotes"]').fill('document');

  // --- Validate "Attachment Type" dropdown dynamics ---
  // 1. Select "URL" and verify input is displayed
  await page.getByRole('combobox', { name: '-- No Attachment --' }).click();
  await page.getByRole('option', { name: 'URL' }).click();
  await expect(page.locator('input[name="attachmentUrl"]')).toBeVisible();

  // 2. Select "File" and verify file upload input appears
  await page.getByRole('combobox', { name: 'URL' }).click();
  await page.getByRole('option', { name: 'File' }).click();
  // Here you may need to adjust the selector for your actual upload control
  await expect(page.locator('input[type="file"]')).toBeVisible();

  // 3. Do not provide a file and click "Upload" (should show warning)
  await page.getByRole('button', { name: 'Upload', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText(equipmentData.requiredFieldAlert);

  // 4. (Optionally) Check that you cannot proceed to the next step if the attachment input is empty
  await expect(page.getByText('Next step label/indicator')).not.toBeVisible();

  // 5. Optionally, switch back to URL, clear the field, try Upload again
  await page.getByRole('combobox', { name: 'File' }).click();
  await page.getByRole('option', { name: 'URL' }).click();
  await page.locator('input[name="attachmentUrl"]').fill('');
  await page.getByRole('button', { name: 'Upload', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText(equipmentData.requiredFieldAlert);
});
