import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';

test('TC_17 Equipment "Next" button behavior validation', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await expect(page.getByLabel('Equipment')).toBeVisible();
  await equipment.navigateToEquipment();
  await expect(equipment.dataGrid).toBeVisible();

  // Open Add Equipment form (using robust locators)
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

  // === Case 1: Try "Next" with required fields blank, expect alert and remain on first step ===
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByRole('alert')).toContainText(
    equipmentData.requiredFieldAlert || 'Please fill all the required fields.'
  );
  // Optionally: check we are still on the first step, e.g., step title or field exists
  await expect(page.locator('input[name="equipmentName"]')).toBeVisible();

  // === Case 2: Fill all required fields and validate we go to next page ===
  await page.locator('input[name="equipmentName"]').fill(equipmentData.newEquipment.name);
  await page.getByRole('combobox', { name: 'Select Equipment Type' }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.type }).click();
  await page.getByRole('combobox').filter({ hasText: /^$/ }).click();
  await page.getByRole('option', { name: equipmentData.newEquipment.family }).click();
  await page.locator('textarea[name="internalNotes"]').fill(equipmentData.newEquipment.notes);

  // Click "Next" -- should navigate to Page 2
  await page.getByRole('button', { name: 'Next' }).click();
  // Check for a page 2 specific field, title, or indicator
  // (Assume "Add New Equipment" or step indicator is now present)
  await expect(page.getByText(/Documents Provisioning/i)).toBeVisible();
});
