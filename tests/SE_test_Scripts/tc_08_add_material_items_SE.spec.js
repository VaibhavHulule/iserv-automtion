import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ServiceHubPage } from '../../pages/ServicehubPage';
import { ProductsPage } from '../../pages/ProductsPage';
import ProductData from '../../test-data/QA/ProductsData.json';

test('TC_08 Add material item SE', async ({ page }) => {
  const login = new LoginPage(page);
  const serviceHub = new ServiceHubPage(page);
  const products = new ProductsPage(page);
  const material = ProductData.AddMaterialItem;

 
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);
  await serviceHub.goToServiceHub();
  await products.gotoMaterialItems();
  await products.fillMaterialItemForm(material);
  await products.submitScopeItem();
  await products.waitForScopeItemCreated();
  await expect(page.locator(products.successMessageContainer)).toContainText(material.successMessage);
  await products.confirmSuccess();
});
