export class QuotesPage {
  constructor(page) {
    this.page = page;
  }

  async openQuotesMenu(menuLabel) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  async clickAddQuote(addQuoteButton) {
    await this.page.getByRole('button', { name: addQuoteButton }).click();
  }

  async selectQuoteType(quoteTypeCombobox, quoteTypeOption) {
    await this.page.getByRole('combobox', { name: quoteTypeCombobox }).click();
    await this.page.getByRole('option', { name: quoteTypeOption }).click();
  }

  async fillQuoteName(nameTextbox, quoteName) {
    const textbox = this.page.getByRole('textbox', { name: nameTextbox });
    await textbox.click();
    await textbox.fill(quoteName);
  }

  async pickDate(chooseDateButton, dateGridcell) {
    await this.page.getByRole('button', { name: chooseDateButton }).click();
    await this.page.getByRole('gridcell', { name: dateGridcell }).click();
  }

  async selectTicket(ticketCombobox, ticketOption) {
    await this.page.getByRole('combobox', { name: ticketCombobox }).click();
    await this.page.getByRole('option', { name: ticketOption }).click();
  }

  async fillDescription(descriptionTextbox, description) {
    const textbox = this.page.getByRole('textbox', { name: descriptionTextbox });
    await textbox.click();
    await textbox.fill(description);
  }

  async clickNext(nextButton) {
    await this.page.getByRole('button', { name: nextButton }).click();
  }

  async addScopeItem(addScopeItemButton, scopeAutocompleteLocator, scopeOption, saveScopeButton) {
    await this.page.getByRole('button', { name: addScopeItemButton }).click();
    await this.page.locator(scopeAutocompleteLocator).click();
    await this.page.getByText(scopeOption).click();
    await this.page.getByRole('button', { name: saveScopeButton }).click();
  }

  async addItem(addItemButton) {
    await this.page.getByRole('button', { name: addItemButton }).click();
  }

  async selectItem(itemCombobox, itemOptionText) {
    await this.page.getByRole('combobox', { name: itemCombobox }).click();
    await this.page.getByText(itemOptionText).click();
  }

  async fillRate(ratePlaceholder, rateValue) {
    await this.page.getByPlaceholder(ratePlaceholder).click();
    await this.page.getByPlaceholder(ratePlaceholder).fill(rateValue);
  }

  async fillQty(qtyPlaceholder, qtyValue) {
    await this.page.getByPlaceholder(qtyPlaceholder).fill(qtyValue);
  }

  async saveItem(saveItemButton) {
    await this.page.getByRole('button', { name: saveItemButton }).click();
  }

  async canvasClicks(clicks) {
    for (const pos of clicks) {
      await this.page.locator('canvas').click({ position: pos });
    }
  }

  async saveAndSend(saveAndSendButton) {
    await this.page.getByRole('button', { name: saveAndSendButton }).click();
  }

  getSuccessMessage(alertRole) {
    return this.page.getByRole(alertRole);
  }

  async addResource(addResourceButton, openButton, resourceListText, resourceSaveButton) {
  await this.page.getByRole('button', { name: addResourceButton }).click();
  await this.page.getByRole('button', { name: openButton }).click();
  await this.page.getByRole('listbox').getByText(resourceListText).click();
  await this.page.getByRole('button', { name: resourceSaveButton }).click();
}

async addItemViaDialog(addItemButton, openButton, itemOptionText, itemSaveButton) {
  await this.page.getByRole('button', { name: addItemButton }).click();
  await this.page.getByRole('button', { name: openButton }).click();
  await this.page.getByText(itemOptionText).click();
  await this.page.getByRole('button', { name: itemSaveButton }).click();
}

async openQuotesMenu(menuLabel) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  async openQuoteById(quoteIdText) {
    await this.page.getByText(quoteIdText).click();
  }

  async clickOverrideApproval(overrideApprovalButton) {
    await this.page.getByRole('button', { name: overrideApprovalButton }).click();
  }

  async canvasClicks(canvasClicks) {
    for (const pos of canvasClicks) {
      await this.page.locator('canvas').click({ position: pos });
    }
  }

  async clickApprove(approveButton) {
    await this.page.getByRole('button', { name: approveButton }).click();
  }

  getSuccessMessage(alertRole) {
    return this.page.getByRole(alertRole);
  }
}
