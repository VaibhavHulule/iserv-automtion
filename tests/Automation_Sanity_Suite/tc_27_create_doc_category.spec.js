import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { KnowledgebasePage } from '../../pages/KnowledgebasePage';
import categoryData from '../../test-data/QA/KnowledgebaseData.json';

test('TC_Add Knowledgebase Category', async ({ page }) => {
  const login = new LoginPage(page);
  const knowledgebase = new KnowledgebasePage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // Navigate to category creation
  await knowledgebase.navigateToKnowledgebase();
  await knowledgebase.navigateToCategories();
  await knowledgebase.clickAddCategoryButton();

  await knowledgebase.setCategoryTitle(categoryData.addCategory.categoryTitle);
  await knowledgebase.setCategoryDescription(categoryData.addCategory.categoryDescription);
  await knowledgebase.setVisibility(categoryData.addCategory.visibilityOption);
  await knowledgebase.setInternalNotes(categoryData.addCategory.internalNotes);
  await knowledgebase.clickSaveButton();

  // CRITICAL FIX: expect() must use Locator, not .textContent() or other value
  await expect(knowledgebase.getSuccessMessage())
    .toContainText(categoryData.addCategory.successMessage);

  await knowledgebase.clickOKButton(categoryData.addCategory.okButtonName);
});
