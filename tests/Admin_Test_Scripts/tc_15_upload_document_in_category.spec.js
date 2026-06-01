import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { KnowledgebasePage } from '../../pages/KnowledgebasePage';
import docData from '../../test-data/QA/docData.json' assert { type: "json" };

test('TC 15 Upload Document to Knowledgebase Category', async ({ page }) => {
  const login = new LoginPage(page);
  const knowledgebase = new KnowledgebasePage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);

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

//   await expect(page.locator(docData.uploadDocument.successDialogSelector))
//     .toContainText(docData.uploadDocument.successMessage1);
const button = page.getByRole('button', { name: 'Update', exact: true });

await expect(button).toBeVisible();   // ensures it's rendered
await button.scrollIntoViewIfNeeded();
await button.click();
  await expect( page.getByText('Document category has been')).toBeVisible();
//   await page.getByRole('button', { name: docData.uploadDocument.okButtonName }).click();
});
