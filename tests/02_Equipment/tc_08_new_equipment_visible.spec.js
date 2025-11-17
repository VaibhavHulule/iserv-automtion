import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { EquipmentPage } from '../../pages/EquipmentPage';
import equipmentData from '../../test-data/QA/EquipmentData.json'

//const equipmentData = require('../../test-data/QA/EquipmentData.json');


test('TC_8 Verify that newly added equipment is visible', async({page})=>{

    const login = new LoginPage(page);
    const equipment = new EquipmentPage(page);

    await login.gotoLoginPage();
    await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
    await expect(page.locator('h5')).toContainText(equipmentData.welcomeMessage);

    await equipment.navigateToEquipment();
    
    await page.getByText(equipmentData.newEquipmentName).click();
    
    await expect(page.getByRole('heading', { name: equipmentData.equipmentHeading, exact: true })).toBeVisible();

});
