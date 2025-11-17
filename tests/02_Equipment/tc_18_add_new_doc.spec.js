import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';

test('TC_18 Equipment Add New Document Validation', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await expect(page.getByLabel('Equipment')).toBeVisible();
  await equipment.navigateToEquipment();
  await expect(equipment.dataGrid).toBeVisible();

  // Click add equipment with robust locator strategy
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

  // Fill main equipment details from JSON
  await page.locator('input[name="equipmentName"]').fill(equipmentData.newEquipment.name);
  await page.getByRole('combobox', { name: 'Select Equipment Type' }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.type }).click();
  await page.getByRole('combobox').filter({ hasText: /^$/ }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.family }).click();
  await page.locator('textarea[name="internalNotes"]').fill(equipmentData.newEquipment.notes);
  await page.getByRole('combobox', { name: equipmentData.newEquipment.status }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.status, exact: true }).click();

  // Go to Add New Document step
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: 'Document', exact: true }).click();

  // Fill all mandatory fields on Add New Document form from JSON
  await page.getByRole('combobox', { name: 'Select Category' }).click();
  await page.getByRole('option', { name: equipmentData.newDocument.category }).click();
  await page.locator('input[name="title"]').fill(equipmentData.newDocument.title);
  await page.locator('.jodit-wysiwyg').fill(equipmentData.newDocument.description);
  await page.getByRole('combobox', { name: equipmentData.newDocument.listingType }).click();
  await page.getByRole('option', { name: equipmentData.newDocument.listingType }).click();
  await page.locator('textarea[name="internalNotes"]').fill(equipmentData.newDocument.internalNotes);
  await page.getByRole('combobox', { name: '-- No Attachment --' }).click();
  await page.getByRole('option', { name: equipmentData.newDocument.attachmentType }).click();
  await page.locator('input[name="attachmentUrl"]').fill(equipmentData.newDocument.attachmentUrl);

  // Submit document
  await page.getByRole('button', { name: 'Upload', exact: true }).click();

  // Validate success message
  await expect(page.locator('#swal2-html-container')).toContainText(equipmentData.docSuccessMsg);

  // Confirm dialog
  await page.getByRole('button', { name: 'OK' }).click();
});
