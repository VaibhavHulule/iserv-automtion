import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { KnowledgebasePage } from '../../pages/KnowledgebasePage';
import docData from '../../test-data/QA/docData.json' assert { type: "json" };

test('TC 14 View added Knowledgebase Category', async ({ page }) => {const login = new LoginPage(page);
  const knowledgebase = new KnowledgebasePage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);

  await page.getByText('Knowledgebase').click();
  await knowledgebase.navigateToCategories();
 await knowledgebase.searchCategory(docData.uploadDocument.categoryTitle);
//Verify the newly added category is visible in the list
const cell = page.getByRole('gridcell', { name: 'View Category Details' });

await expect(cell).toBeVisible();
await expect(cell).toContainText(docData.uploadDocument.categoryTitle);
});