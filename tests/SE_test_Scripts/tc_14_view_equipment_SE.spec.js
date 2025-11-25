import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';

test('TC_14 View Equipment SE', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);
  await equipment.navigateToEquipment();

  // Wait until the equipment grid/table is visible
  await equipment.dataGrid.waitFor({ state: 'visible', timeout: 10000 });

  // Optionally, assert that the grid is present
  await expect(equipment.dataGrid).toBeVisible();
});
