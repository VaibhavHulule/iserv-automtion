import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { QuotesPage } from '../../pages/QuotesPage.js';
import quotesDataRaw from '../../test-data/QA/quotesData.json';
const quotesData = resolveTestData(quotesDataRaw);

test('TC 06 Create Fixed Fee Quote', async ({ page }) => {
  const login = new LoginPage(page);
  const quotes = new QuotesPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);

  await quotes.openQuotesMenu(entity('quote'));
  await page.waitForTimeout(1000); 
  await quotes.clickAddQuote(entity('quote', 'createButton'));
  await quotes.selectQuoteType(
    quotesData.createQuote.quoteTypeCombobox,
    quotesData.createQuote.quoteTypeOption
  );
  await quotes.fillQuoteName(
    quotesData.createQuote.nameTextbox,
    quotesData.createQuote.quoteName
  );
  await quotes.pickDate(
    quotesData.createQuote.chooseDateButton,
    quotesData.createQuote.dateGridcell
  );
  await quotes.selectTicket(
    quotesData.createQuote.ticketCombobox,
    quotesData.createQuote.ticketOption
  );
  await quotes.fillDescription(
    quotesData.createQuote.descriptionTextbox,
    quotesData.createQuote.description
  );
  await quotes.clickNext(quotesData.createQuote.nextButton);

  // Scope Item
  await quotes.addScopeItem(
    quotesData.createQuote.addScopeItemButton,
    quotesData.createQuote.scopeAutocompleteLocator,
    quotesData.createQuote.scopeOption,
    quotesData.createQuote.saveScopeButton
  );

  // Add Item
  await quotes.addItem(quotesData.createQuote.addItemButton);
  await quotes.selectItem(
    quotesData.createQuote.itemCombobox,
    quotesData.createQuote.itemOptionText
  );
  await quotes.fillRate(
    quotesData.createQuote.ratePlaceholder,
    quotesData.createQuote.rateValue
  );
  await quotes.fillQty(
    quotesData.createQuote.qtyPlaceholder,
    quotesData.createQuote.qtyValue
  );
  await quotes.saveItem(quotesData.createQuote.saveItemButton);

  // Next section
  await quotes.clickNext(quotesData.createQuote.nextButton);

  // Canvas clicks (for drawing signature or highlight)
  await quotes.canvasClicks(quotesData.createQuote.canvasClicks);

  // Final submit
  await quotes.saveAndSend(quotesData.createQuote.saveAndSendButton);

  await quotes.confirmSend();
  // Assert
  // await quotes.searchQuote(quotesData.createQuote.quoteName);

  await expect(
    quotes.getSuccessMessage(quotesData.createQuote.alertRole)
  ).toContainText(quotesData.createQuote.successMessage);
});
