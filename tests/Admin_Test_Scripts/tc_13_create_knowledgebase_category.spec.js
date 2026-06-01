import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { KnowledgebasePage } from '../../pages/KnowledgebasePage';
import categoryData from '../../test-data/QA/categoryData.json' assert { type: "json" };

test('TC 13 Add Knowledgebase Category', async ({ page }) => {
  const login = new LoginPage(page);
  const knowledgebase = new KnowledgebasePage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);

  // Navigate to category creation
  await knowledgebase.navigateToKnowledgebase();
  await knowledgebase.navigateToCategories();
  await knowledgebase.clickAddCategoryButton();

  await knowledgebase.setCategoryTitle(categoryData.addCategory.categoryTitle);
  await knowledgebase.setCategoryDescription(categoryData.addCategory.categoryDescription);
  await knowledgebase.setVisibility(categoryData.addCategory.visibilityOption);
  await knowledgebase.setInternalNotes(categoryData.addCategory.internalNotes);
  await knowledgebase.clickSaveButton();
  await knowledgebase.searchCategory(docData.uploadDocument.categoryTitle);
  //Verify the newly added category is visible in the list
  const cell = page.getByRole('gridcell', { name: 'View Category Details' });
  
  await expect(cell).toBeVisible();
  await expect(cell).toContainText(docData.uploadDocument.categoryTitle);

  // CRITICAL FIX: expect() must use Locator, not .textContent() or other value
//   await expect(knowledgebase.getSuccessMessage())
//     .toContainText(categoryData.addCategory.successMessage);

//   await knowledgebase.clickOKButton(categoryData.addCategory.okButtonName);
});
