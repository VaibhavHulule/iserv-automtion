import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test("TC_05_CU Verify “My Tickets” count is displayed", async({page}) => {

    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.loginCU(process.env.CUUSERNAME, process.env.PASSWORD);

    // Step 1: Dashboard → get expected count
    const countText = await page
        .locator("//p[text()='My tickets']/following-sibling::h1")
        .textContent();
    const expectedCount = parseInt(countText.trim(), 10);

    let actualCount = 0;

    // Pagination locator
    const paginationLocator = page.locator("//p[contains(@class,'MuiTablePagination-displayedRows')]");

    try {
        // Step 2: Try to wait for pagination (if it exists)
        await paginationLocator.waitFor({ state: "visible", timeout: 10000 });

        // Pagination found → Extract total count
        const paginationText = await paginationLocator.textContent(); 
        const match = paginationText.match(/of\s+(\d+)/);

        actualCount = match ? parseInt(match[1], 10) : 0;
        console.log("Total rows from pagination:", actualCount);

    } catch (e) {
        // Pagination NOT found → count rows manually
        console.log("Pagination not found → counting rows manually…");

        const rowsLocator = page.locator("//div[@role='rowgroup']//div[@role='row']");

        // Step 3: Wait for rows (if present)
        await rowsLocator.first().waitFor({ state: 'visible', timeout: 10000 })
            .catch(() => console.log("No rows appeared → count stays 0"));

        actualCount = await rowsLocator.count();
        console.log("Total rows counted manually:", actualCount);
    }

    // Step 4: Assertion
    expect(actualCount).toBe(expectedCount);
});
