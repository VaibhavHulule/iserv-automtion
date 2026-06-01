import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { QuotesPage } from '../../pages/QuotesPage.js';
import quotesDataRaw from '../../test-data/QA/quotesData.json';
const quotesData = resolveTestData(quotesDataRaw);

test('TC 08 Quote Override Approval', async ({ page }) => {
  const login = new LoginPage(page);
  const quotes = new QuotesPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);

  // Open Quotes menu
  await quotes.openQuotesMenu(entity('quote'));

  // Click on specific Quote ID text
  await quotes.openQuoteById(quotesData.overrideQuoteApproval.quoteIdText);

  // Click 'Override Approval'
  await quotes.clickOverrideApproval(quotesData.overrideQuoteApproval.overrideApprovalButton);

  // Canvas signature/drawing (twice)
  await quotes.canvasClicks(quotesData.overrideQuoteApproval.canvasClicks);

  // Click Approve
  await quotes.clickApprove(quotesData.overrideQuoteApproval.approveButton);

  // Assert success
  await expect(
    quotes.getSuccessMessage(quotesData.overrideQuoteApproval.alertRole)
  ).toContainText(quotesData.overrideQuoteApproval.successMessage);
});
