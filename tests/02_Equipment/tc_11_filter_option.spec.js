import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';

test('TC_11 Validate Filter options on Equipment page', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await expect(page.getByLabel('Equipment')).toBeVisible();

  // Navigate to Equipment
  await equipment.navigateToEquipment();
  await expect(equipment.dataGrid).toBeVisible();

  // Store initial row count for comparison
  const initialRowCount = await equipment.getVisibleRowCount();
  expect(initialRowCount).toBeGreaterThan(0);

  // Open Equipment Name column menu and click Filter
  const equipmentNameHeader = page.locator('div[role="columnheader"]:has-text("Equipment Name")');
  await equipmentNameHeader.hover();
  const columnMenuBtn = equipmentNameHeader.locator('button').last();
  await expect(columnMenuBtn).toBeVisible();
  await columnMenuBtn.click();

  await page.getByText(equipmentData.filterOptions.filterButton).click();

  // Enter filter value "ITH"
  await page.getByRole('textbox', { name: 'Value' }).fill(equipmentData.filterOptions.testValues.value1);
  await page.getByRole('textbox', { name: 'Value' }).press('Enter');
  await expect(equipment.dataGrid).toBeVisible();

  // Change operator to "does not contain"
  await page.getByRole('combobox', { name: /Operator/ }).click();
  await page.getByRole('option', { name: equipmentData.filterOptions.operators.doesNotContain }).click();
  await expect(equipment.dataGrid).toBeVisible();

  // Change operator to "equals"
  await page.getByRole('combobox', { name: /Operator/ }).click();
  await page.getByRole('option', { name: equipmentData.filterOptions.operators.equals }).click();
  await expect(equipment.dataGrid).toBeVisible();

  // Change column to "Level"
  await page.getByRole('combobox', { name: /Columns/ }).click();
  await page.getByRole('option', { name: equipmentData.filterOptions.columns.level }).click();

  // Change operator to "does not contain"
  await page.getByRole('combobox', { name: /Operator/ }).click();
  await page.getByRole('option', { name: equipmentData.filterOptions.operators.doesNotContain }).click();

  // Enter filter value "DISACTIVE"
  await page.getByRole('textbox', { name: 'Value' }).click();
  await page.getByRole('textbox', { name: 'Value' }).fill(equipmentData.filterOptions.testValues.value2);
  await page.getByRole('textbox', { name: 'Value' }).press('Enter');
  await expect(equipment.dataGrid).toBeVisible();

  // Change operator back to "contains"
  await page.getByRole('combobox', { name: /Operator/ }).click();
  await page.getByRole('option', { name: equipmentData.filterOptions.operators.contains }).click();
  await expect(equipment.dataGrid).toBeVisible();

});
