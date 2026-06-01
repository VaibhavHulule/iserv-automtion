import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';

test('TC 32  Verify newly  added equipment ', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await expect(page.getByLabel('Equipment')).toBeVisible();
  await equipment.navigateToEquipment();
  await equipment.searchEquipment(equipmentData.searchEquipment);

  // Verify the newly added equipment appears in the search results
  const equipmentRow = page.locator('.MuiDataGrid-row').filter({ hasText: equipmentData.searchEquipment });
  await expect(equipmentRow).toBeVisible();


});