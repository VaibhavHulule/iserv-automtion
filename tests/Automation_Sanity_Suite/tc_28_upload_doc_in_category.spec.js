import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { KnowledgebasePage } from '../../pages/KnowledgebasePage';
import docData from '../../test-data/QA/KnowledgebaseData.json';

test('TC_Upload Document to Knowledgebase Category', async ({ page }) => {
  const login = new LoginPage(page);
  const knowledgebase = new KnowledgebasePage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  await page.getByText('Knowledgebase').click();
  await knowledgebase.navigateToCategories();

  await page.getByRole('button', { name: 'Actions' }).nth(1).click();
  await page.getByRole('button', { name: 'Upload Documents' }).click();

  await page.getByRole('dialog').locator('input[name="title"]').fill(docData.uploadDocument.documentTitle);
  await page.getByRole('dialog').locator('.jodit-wysiwyg').fill(docData.uploadDocument.documentDescription);

  await page.getByRole('dialog').getByRole('combobox', { name: docData.uploadDocument.visibilityOption }).click();
  await page.getByRole('option', { name: docData.uploadDocument.visibilityOption }).click();

  await page.getByRole('dialog').getByRole('combobox', { name: docData.uploadDocument.attachmentCombobox }).click();
  await page.getByRole('option', { name: docData.uploadDocument.attachmentOption }).click();

  // KEY FIX: setInputFiles on input[type="file"] inside the dialog!
  await page.getByRole('dialog').locator('input[type="file"]').setInputFiles(docData.uploadDocument.filePath);

  await page.getByRole('dialog').getByRole('button', { name: docData.uploadDocument.uploadButtonName, exact: true }).click();

  await expect(page.locator(docData.uploadDocument.successDialogSelector))
    .toContainText(docData.uploadDocument.successMessage);

  await page.getByRole('button', { name: docData.uploadDocument.okButtonName }).click();
});
