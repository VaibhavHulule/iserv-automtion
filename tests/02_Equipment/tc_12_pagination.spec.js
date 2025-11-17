import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';

test('TC_12 Validate rows per page and pagination on Equipment page', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await expect(page.getByLabel('Equipment')).toBeVisible();
  await equipment.navigateToEquipment();
  await expect(equipment.dataGrid).toBeVisible();

  // Set rows per page to '5' (from JSON)
  await page.getByRole('combobox', { name: 'Rows per page:' }).click();
  await page.getByRole('option', { name: equipmentData.paginationOptions.rows5, exact: true }).click();

  // Click next and previous page buttons using button labels
  await page.getByRole('button', { name: 'Go to next page' }).click();
  await page.getByRole('button', { name: 'Go to previous page' }).click();

  // Set rows per page to '10' (from JSON)
  await page.getByRole('combobox', { name: 'Rows per page:' }).click();
  await page.getByRole('option', { name: equipmentData.paginationOptions.rows10, exact: true }).click();
});
