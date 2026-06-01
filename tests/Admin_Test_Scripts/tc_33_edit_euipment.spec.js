import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';

test('TC 33 Edit newly added  equipment', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await expect(page.getByLabel('Equipment')).toBeVisible();
  await equipment.navigateToEquipment();
  await equipment.searchEquipment(equipmentData.searchEquipment);

await equipment.editEquipment(equipmentData.updatedEquipmentName);

await expect(
  page.getByText('The Equipment has been updated successfully')
).toBeVisible();
await expect(page.getByRole('alert')).toContainText('The Equipment has been updated successfully');


});