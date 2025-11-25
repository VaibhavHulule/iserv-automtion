import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { KnowledgebasePage } from '../../pages/KnowledgebasePage';

test('TC_View_Knowledgebase_Document_Categories_SE', async ({ page }) => {
  const login = new LoginPage(page);
  const kb = new KnowledgebasePage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);
  await kb.navigateToKnowledgebase();

  // Navigate to "Document Categories" (using the categories navigation method)
  await kb.navigateToDocuments();

  // Wait until the Document Categories grid/table is visible
  await page.waitForSelector('[role="grid"]', { state: 'visible', timeout: 10000 });

  // Optionally, assert that the grid/table is visible
  await expect(page.locator('[role="grid"]')).toBeVisible();
});
