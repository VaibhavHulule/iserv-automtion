import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { KnowledgebasePage } from '../../pages/KnowledgebasePage';
import docData from '../../test-data/QA/docData.json' assert { type: "json" };

test('TC 16 Delete Document to Knowledgebase Category', async ({ page }) => {const login = new LoginPage(page);
  const knowledgebase = new KnowledgebasePage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);

  await page.getByText('Knowledgebase').click();
  await knowledgebase.navigateToCategories();
 await knowledgebase.searchCategory(docData.uploadDocument.categoryTitle);
  await page.getByRole('button', { name: 'Actions' }).nth(3).click();
  await knowledgebase.confirmDelete();
  await page.waitForTimeout(3000); // Wait for deletion to process

});