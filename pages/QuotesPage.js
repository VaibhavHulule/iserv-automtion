export class QuotesPage {
  constructor(page) {
    this.page=page;

    // ---------- MAIN NAV ----------
    this.menuLabel=(label)=>page.getByLabel(label,{exact:true});

    // ---------- BUTTONS ----------
    this.roleButton=(btn)=>page.getByRole('button',{name:btn});
    this.nextButton=(btn)=>page.getByRole('button',{name:btn});
    this.saveItemButton=(btn)=>page.getByRole('button',{name:btn});
    this.saveAndSendButton=(btn)=>page.getByRole('button',{name:btn});
    this.overrideApprovalButton=(btn)=>page.getByRole('button',{name:btn});
    this.approveButton=(btn)=>page.getByRole('button',{name:btn});

    // ---------- COMBOBOXES & OPTIONS ----------
    this.combobox=(name)=>page.getByRole('combobox',{name});
    this.option=(value)=>page.getByRole('option',{name:value});
    this.listboxText=(text)=>page.getByRole('listbox').getByText(text);

    // ---------- TEXTBOXES & PLACEHOLDERS ----------
    this.textbox=(name)=>page.getByRole('textbox',{name});
    this.placeholder=(ph)=>page.getByPlaceholder(ph);

    // ---------- GRID & DIALOGS ----------
    this.gridcell=(cell)=>page.getByRole('gridcell',{name:cell});
    this.scopeAutocomplete=(locator)=>page.locator(locator);
    this.dialogText=(text)=>page.getByText(text);

    // ---------- SUCCESS MSG ----------
    this.successMsg=(role)=>page.getByRole(role);

    // ---------- OTHER LOCATORS ----------
    this.canvas=page.locator('canvas');

    // ---------- QUOTE OPEN ----------
    this.quoteById=(id)=>page.getByText(id);
  }

  // ---------- MENU ----------
  async openQuotesMenu(menuLabel) {
    await this.menuLabel(menuLabel).click();
  }

  // ---------- CREATE QUOTE ----------
  async clickAddQuote(addQuoteButton) {
    await this.roleButton(addQuoteButton).click();
  }

  async selectQuoteType(quoteTypeCombobox, quoteTypeOption) {
    await this.combobox(quoteTypeCombobox).click();
    await this.option(quoteTypeOption).click();
  }

  async fillQuoteName(nameTextbox, quoteName) {
    await this.textbox(nameTextbox).click();
    await this.textbox(nameTextbox).fill(quoteName);
  }

  async pickDate(chooseDateButton, dateGridcell) {
    await this.roleButton(chooseDateButton).click();
    await this.gridcell(dateGridcell).click();
  }

  async selectTicket(ticketCombobox, ticketOption) {
    await this.combobox(ticketCombobox).click();
    await this.option(ticketOption).click();
  }

  async fillDescription(descriptionTextbox, description) {
    await this.textbox(descriptionTextbox).click();
    await this.textbox(descriptionTextbox).fill(description);
  }

  async clickNext(nextButton) {
    await this.nextButton(nextButton).click();
  }

  // ---------- SCOPE ITEM ----------
  async addScopeItem(addScopeItemButton, scopeAutocompleteLocator, scopeOption, saveScopeButton) {
    await this.roleButton(addScopeItemButton).click();
    await this.scopeAutocomplete(scopeAutocompleteLocator).click();
    await this.dialogText(scopeOption).click();
    await this.saveItemButton(saveScopeButton).click();
  }

  async addItem(addItemButton) {
    await this.roleButton(addItemButton).click();
  }

  async selectItem(itemCombobox, itemOptionText) {
    await this.combobox(itemCombobox).click();
    await this.dialogText(itemOptionText).click();
  }

  async fillRate(ratePlaceholder, rateValue) {
    await this.placeholder(ratePlaceholder).click();
    await this.placeholder(ratePlaceholder).fill(rateValue);
  }

  async fillQty(qtyPlaceholder, qtyValue) {
    await this.placeholder(qtyPlaceholder).fill(qtyValue);
  }

  async saveItem(saveItemButton) {
    await this.saveItemButton(saveItemButton).click();
  }

  async canvasClicks(clicks) {
    for(const pos of clicks) {
      await this.canvas.click({position:pos});
    }
  }

  async saveAndSend(saveAndSendButton) {
    await this.saveAndSendButton(saveAndSendButton).click();
  }

  getSuccessMessage(alertRole) {
    return this.successMsg(alertRole);
  }

  // ---------- RESOURCE ITEM ----------
  async addResource(addResourceButton, openButton, resourceListText, resourceSaveButton) {
    await this.roleButton(addResourceButton).click();
    await this.roleButton(openButton).click();
    await this.listboxText(resourceListText).click();
    await this.roleButton(resourceSaveButton).click();
  }

  // ---------- ADD ITEM DIALOG ----------
  async addItemViaDialog(addItemButton, openButton, itemOptionText, itemSaveButton) {
    await this.roleButton(addItemButton).click();
    await this.roleButton(openButton).click();
    await this.dialogText(itemOptionText).click();
    await this.roleButton(itemSaveButton).click();
  }

  async openQuoteById(quoteIdText) {
    await this.quoteById(quoteIdText).click();
  }

  async clickOverrideApproval(overrideApprovalButton) {
    await this.overrideApprovalButton(overrideApprovalButton).click();
  }

  async clickApprove(approveButton) {
    await this.approveButton(approveButton).click();
  }
}
