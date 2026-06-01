import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';
import { ProvisionsPage } from '../../pages/ProvisionsPage';

test('TC 38  Delete Provision  ', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);
  const provision =new ProvisionsPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await expect(page.getByLabel('Equipment')).toBeVisible();
  await provision.navigateToProvision();
  await equipment.searchEquipment(equipmentData.searchEquipment);

  // Verify the newly added provision appears in the search results
  const equipmentRow = page.locator('.MuiDataGrid-row').filter({ hasText: equipmentData.searchEquipment });
  await expect(equipmentRow).toBeVisible();

// Delete provision
await provision.deleteProvision();
  await expect(
    page.getByText('The Provision has been deleted successfully')
  ).toBeVisible();
  

});