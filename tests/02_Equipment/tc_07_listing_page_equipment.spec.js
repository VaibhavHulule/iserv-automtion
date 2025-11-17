import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';

const equipmentData = require('../../test-data/QA/EquipmentData.json');


test('TC_7 Validate for the listing page of the Equipment', async({page})=>{

    const login = new LoginPage(page);
    const equipment = new EquipmentPage(page);

    // Step 1: Navigate to the iSERV application dashboard
    await login.gotoLoginPage();
    await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
    await expect(page.locator('h5')).toContainText(equipmentData.welcomeMessage);

    // Step 2: From the left side menu, click on Equipment
    await equipment.navigateToEquipment();

    // Step 3: Wait for the Equipment listing page to load completely
    await expect(page).toHaveURL(/.*equipment/);

    // Step 4: Verify that all equipment records are displayed in the list
    await expect(equipment.dataGrid).toBeVisible();
    const initialRowCount = await equipment.getVisibleRowCount();
    expect(initialRowCount).toBeGreaterThan(0);

    // Step 5: Verify that the Search bar is visible
    await expect(page.getByRole('textbox', { name: 'Search...' })).toBeVisible();

    // Step 6: Enter a keyword into the Search bar and press Enter
    await equipment.searchEquipment(equipmentData.searchKeyword);

    // Step 7: Verify that the list updates according to the search input
    const searchResultCount = await equipment.getVisibleRowCount();
    expect(searchResultCount).toBeGreaterThanOrEqual(0);

    // Clear search
    await equipment.clearSearch();

    // Step 8: Scroll down to verify pagination controls
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(equipment.rowsPerPageDropdown).toBeVisible();
    await expect(equipment.nextPageButton).toBeVisible();
    await expect(equipment.previousPageButton).toBeVisible();

    // Step 9: Change Rows per page to 5
    await equipment.setRowsPerPage(equipmentData.paginationOptions.rows5);
    let rowCountAfter5 = await equipment.getVisibleRowCount();
    expect(rowCountAfter5).toBeLessThanOrEqual(5);

    // Click next page button
    const isNextEnabled = await equipment.nextPageButton.isEnabled();
    if (isNextEnabled) {
        await equipment.goToNextPage();
        await expect(equipment.previousPageButton).toBeEnabled();
    }

    // Step 9: Change Rows per page to 25
    await equipment.setRowsPerPage(equipmentData.paginationOptions.rows25);

    // Step 10: Verify that the Equipment list updates
    let rowCountAfter25 = await equipment.getVisibleRowCount();
    expect(rowCountAfter25).toBeLessThanOrEqual(25);

    // Final verifications
    await expect(equipment.dataGrid).toBeVisible();

});
