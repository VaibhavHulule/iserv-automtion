import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json';

test('TC_10 Validate Level column sort options', async ({ page }) => {
  const login = new LoginPage(page);
  const equipment = new EquipmentPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await expect(page.getByLabel('Equipment')).toBeVisible();

  await equipment.navigateToEquipment();
  await expect(equipment.dataGrid).toBeVisible();

  // Find the Level header cell
  const levelHeaderCell = page.locator('div[role="columnheader"]:has-text("Level")');
  await expect(levelHeaderCell).toBeVisible();

  // Hover Level header cell to reveal the column menu button
  await levelHeaderCell.hover();

  // Now the 3-dots menu should become visible
  const menuBtn = levelHeaderCell.locator('button[aria-label="Level column menu"]');
  await expect(menuBtn).toBeVisible();
  await menuBtn.click();

  // Sort ASC
  await expect(page.getByText(equipmentData.sortOptions.asc, { exact: true })).toBeVisible();
  await page.getByText(equipmentData.sortOptions.asc, { exact: true }).click();
  await expect(equipment.dataGrid).toBeVisible();

  // Unsort
  await levelHeaderCell.hover();
  await expect(menuBtn).toBeVisible();
  await menuBtn.click();
  await expect(page.getByText(equipmentData.sortOptions.unsort, { exact: true })).toBeVisible();
  await page.getByText(equipmentData.sortOptions.unsort, { exact: true }).click();
  await expect(equipment.dataGrid).toBeVisible();

  // Sort DESC
  await levelHeaderCell.hover();
  await expect(menuBtn).toBeVisible();
  await menuBtn.click();
  await expect(page.getByText(equipmentData.sortOptions.desc, { exact: true })).toBeVisible();
  await page.getByText(equipmentData.sortOptions.desc, { exact: true }).click();
  await expect(equipment.dataGrid).toBeVisible();
});
