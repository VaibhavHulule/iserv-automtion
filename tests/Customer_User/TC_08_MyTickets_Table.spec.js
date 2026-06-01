import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { LoginPage } from '../../pages/LoginPage';

test("TC_08_CU Verify My Tickets table loads", async({page}) => {

    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.loginCU(process.env.CUUSERNAME, process.env.PASSWORD);


    const rowsLocator = page.locator("//div[@role='rowgroup']//div[@role='row']");
    let rowCount = 0;

    try {
        await rowsLocator.first().waitFor({ state: 'visible', timeout: 20000 });
        console.log("Total Tickets present: "+(rowCount = await rowsLocator.count()));
    } catch (e) {
        // No rows appeared → verify "No Tickets" message
        await expect(page.locator(`//div[contains(text(),'${entity('ticket', 'noItemsMessage')}')]`))
            .toBeVisible();
        console.log(`No ${entity('ticket')} present under ${entity('ticket', 'myTicketsHeading')} section`);
    }

});
