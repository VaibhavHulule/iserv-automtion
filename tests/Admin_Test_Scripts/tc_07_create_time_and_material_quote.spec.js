import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { QuotesPage } from '../../pages/QuotesPage.js';
import quotesDataRaw from '../../test-data/QA/quotesData.json';
const quotesData = resolveTestData(quotesDataRaw);

test('TC 07 Create Time & Material Quote With Resource', async ({ page }) => {
  const login = new LoginPage(page);
  const quotes = new QuotesPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);

  // Navigate to Quotes
  await quotes.openQuotesMenu(entity('quote'));

  // Sometimes menu may appear twice, add this if needed:
  if (entity('quote'))
    await quotes.openQuotesMenu(entity('quote'));

  // Add Quote
  await quotes.clickAddQuote(entity('quote', 'createButton'));

  // Select Quote Type
  await quotes.selectQuoteType(
    quotesData.createQuoteWithResource.quoteTypeCombobox,
    quotesData.createQuoteWithResource.quoteTypeOption
  );

  // Fill Quote Name
  await quotes.fillQuoteName(
    quotesData.createQuoteWithResource.nameTextbox,
    quotesData.createQuoteWithResource.quoteName
  );

  // Pick Date
  await quotes.pickDate(
    quotesData.createQuoteWithResource.chooseDateButton,
    quotesData.createQuoteWithResource.dateGridcell
  );

  // Select Ticket
  await quotes.selectTicket(
    quotesData.createQuoteWithResource.ticketCombobox,
    quotesData.createQuoteWithResource.ticketOption
  );

  // Fill Description
  await quotes.fillDescription(
    quotesData.createQuoteWithResource.descriptionTextbox,
    quotesData.createQuoteWithResource.description
  );

  // Next
  await quotes.clickNext(quotesData.createQuoteWithResource.nextButton);

  // Add Resource
  await quotes.addResource(
    quotesData.createQuoteWithResource.addResourceButton,
    quotesData.createQuoteWithResource.resourceOpenButton,
    quotesData.createQuoteWithResource.resourceListText,
    quotesData.createQuoteWithResource.resourceSaveButton
  );

  // Add Item
  await quotes.addItemViaDialog(
    quotesData.createQuoteWithResource.addItemButton,
    quotesData.createQuoteWithResource.itemOpenButton,
    quotesData.createQuoteWithResource.itemOptionText,
    quotesData.createQuoteWithResource.itemSaveButton
  );

  // Next
  await quotes.clickNext(quotesData.createQuoteWithResource.nextButton);

  // Canvas Clicks (signature or drawing)
  await quotes.canvasClicks(quotesData.createQuoteWithResource.canvasClicks);

  // Final Save & Send
  await quotes.saveAndSend(quotesData.createQuoteWithResource.saveAndSendButton);
  await page.waitForTimeout(500);
await quotes.confirmSend();

  // Assert success
  await expect(
    quotes.getSuccessMessage(quotesData.createQuoteWithResource.alertRole)
  ).toContainText(quotesData.createQuoteWithResource.successMessage);
});
