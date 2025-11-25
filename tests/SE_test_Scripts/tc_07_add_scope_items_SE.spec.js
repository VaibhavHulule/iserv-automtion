import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { ServiceHubPage } from '../../pages/ServicehubPage.js';
import { ProductsPage } from '../../pages/ProductsPage.js';
import ProductData from '../../test-data/QA/ProductsData.json';

test('TC_07 Add scope item', async ({ page }) => {
    const login = new LoginPage(page);
    const serviceHub = new ServiceHubPage(page);
    const products = new ProductsPage(page);
    const scope = ProductData.AddScopeItem;

    await login.gotoLoginPage();
    await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

    await serviceHub.goToServiceHub();
    await products.gotoScopeItems();
    await products.fillScopeItemForm(scope);
    await products.submitScopeItem();
    await products.waitForScopeItemCreated();
    // Assertion only in the test file:
    await expect(page.locator(products.successMessageContainer)).toContainText(scope.successMessage);
    await products.confirmSuccess();
});
