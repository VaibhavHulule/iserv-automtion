export class QuotesPage {
  constructor(page) {
    this.page = page;
  }

  // Open Quotes menu using label
  async openQuotesMenu(menuLabel) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  // Click Add Quote button
  async clickAddQuote(addQuoteButton) {
    await this.page.getByRole('button', { name: addQuoteButton }).click();
  }

  // Select Quote Type from combobox
  async selectQuoteType(quoteTypeCombobox, quoteTypeOption) {
    await this.page.getByRole('combobox', { name: quoteTypeCombobox }).click();
    await this.page.getByRole('option', { name: quoteTypeOption }).click();
  }

  // Fill Quote Name textbox
  async fillQuoteName(nameTextbox, quoteName) {
    const textbox = this.page.getByRole('textbox', { name: nameTextbox });
    await textbox.click();
    await textbox.fill(quoteName);
  }

  // Pick date from date picker gridcell
  async pickDate(chooseDateButton, dateGridcell) {
    await this.page.getByRole('button', { name: chooseDateButton }).click();
    await this.page.getByRole('gridcell', { name: dateGridcell }).click();
  }

  // Select ticket from dropdown
  async selectTicket(ticketCombobox, ticketOption) {
    await this.page.getByRole('combobox', { name: ticketCombobox }).click();
    await this.page.getByRole('option', { name: ticketOption }).click();
  }

  // Fill description field
  async fillDescription(descriptionTextbox, description) {
    const textbox = this.page.getByRole('textbox', { name: descriptionTextbox });
    await textbox.click();
    await textbox.fill(description);
  }

  // Click Next button
  async clickNext(nextButton) {
    await this.page.getByRole('button', { name: nextButton }).click();
  }

  // Add Scope Item (scope modal flow)
  async addScopeItem(addScopeItemButton, scopeAutocompleteLocator, scopeOption, saveScopeButton) {
    await this.page.getByRole('button', { name: addScopeItemButton }).click();
    await this.page.locator(scopeAutocompleteLocator).click();
    await this.page.getByText(scopeOption).click();
    await this.page.getByRole('button', { name: saveScopeButton }).click();
  }

  // Click Add Item button
  async addItem(addItemButton) {
    await this.page.getByRole('button', { name: addItemButton }).click();
  }

  // Select Line Item
  async selectItem(itemCombobox, itemOptionText) {
    await this.page.getByRole('combobox', { name: itemCombobox }).click();
    await this.page.getByText(itemOptionText).click();
  }

  // Fill rate input
  async fillRate(ratePlaceholder, rateValue) {
    await this.page.getByPlaceholder(ratePlaceholder).click();
    await this.page.getByPlaceholder(ratePlaceholder).fill(rateValue);
  }

  // Fill quantity input
  async fillQty(qtyPlaceholder, qtyValue) {
    await this.page.getByPlaceholder(qtyPlaceholder).fill(qtyValue);
  }

  // Save item inside dialog
  async saveItem(saveItemButton) {
    await this.page.getByRole('button', { name: saveItemButton }).click();
  }

  // Perform multiple canvas clicks
  async canvasClicks(clicks) {
    for (const pos of clicks) {
      await this.page.locator('canvas').click({ position: pos });
    }
  }

  // Save & Send Quote
  async saveAndSend(saveAndSendButton) {
    await this.page.getByRole('button', { name: saveAndSendButton }).click();
  }

  // Success message locator
  getSuccessMessage(alertRole) {
    return this.page.getByRole(alertRole);
  }

  // Add Resource (resource modal flow)
  async addResource(addResourceButton, openButton, resourceListText, resourceSaveButton) {
    await this.page.getByRole('button', { name: addResourceButton }).click();
    await this.page.getByRole('button', { name: openButton }).click();
    await this.page.getByRole('listbox').getByText(resourceListText).click();
    await this.page.getByRole('button', { name: resourceSaveButton }).click();
  }

  // Add Item using dialog flow
  async addItemViaDialog(addItemButton, openButton, itemOptionText, itemSaveButton) {
    await this.page.getByRole('button', { name: addItemButton }).click();
    await this.page.getByRole('button', { name: openButton }).click();
    await this.page.getByText(itemOptionText).click();
    await this.page.getByRole('button', { name: itemSaveButton }).click();
  }

  // Open a specific Quote by ID
  async openQuoteById(quoteIdText) {
    await this.page.getByText(quoteIdText).click();
  }

  // Click Override Approval
  async clickOverrideApproval(overrideApprovalButton) {
    await this.page.getByRole('button', { name: overrideApprovalButton }).click();
  }

  // Click Approve button
  async clickApprove(approveButton) {
    await this.page.getByRole('button', { name: approveButton }).click();
  }
}
