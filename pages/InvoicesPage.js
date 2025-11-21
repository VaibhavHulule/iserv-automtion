export class InvoicesPage {
  constructor(page) {
    this.page = page;
  }

  // Open invoices menu using label
  async openInvoicesMenu(menuLabel) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  // Open invoice by clicking invoice title text
  async openInvoiceByTitle(invoiceTitle) {
    await this.page.getByText(invoiceTitle).click();
  }

  // Click "Create Invoice" button
  async clickCreateInvoice(createInvoiceButton) {
    await this.page.getByRole('button', { name: createInvoiceButton }).click();
  }

  // Select ticket from dropdown
  async selectTicket(ticketCombobox, ticketOption) {
    await this.page.getByRole('combobox', { name: ticketCombobox }).click();
    await this.page.getByRole('option', { name: ticketOption }).click();
  }

  // Select service report from dropdown
  async selectServiceReport(serviceReportCombobox, serviceReportOption) {
    await this.page.getByRole('combobox', { name: serviceReportCombobox }).click();
    await this.page.getByRole('option', { name: serviceReportOption }).click();
  }

  // Pick a date from date picker
  async pickDate(chooseDateButton, dateGridcell) {
    await this.page.getByRole('button', { name: chooseDateButton }).click();
    await this.page.getByRole('gridcell', { name: dateGridcell }).click();
  }

  // Select billing address from dropdown
  async selectBillingAddress(billingAddressCombobox, billingAddressOption) {
    await this.page.getByRole('combobox', { name: billingAddressCombobox }).click();
    await this.page.getByRole('option', { name: billingAddressOption }).click();
  }

  // Fill PO number input field
  async fillPONumber(poNumberTextbox, poNumber) {
    const textbox = this.page.getByRole('textbox', { name: poNumberTextbox });
    await textbox.click();
    await textbox.fill(poNumber);
  }

  // Fill notes field
  async fillNotes(notesTextbox, notes) {
    const textbox = this.page.getByRole('textbox', { name: notesTextbox });
    await textbox.click();
    await textbox.fill(notes);
  }

  // Click 'Next' button
  async clickNext(nextButton) {
    await this.page.getByRole('button', { name: nextButton }).click();
  }

  // Perform multiple canvas clicks
  async canvasClicks(canvasClicks) {
    for (const pos of canvasClicks) {
      await this.page.locator('canvas').click({ position: pos });
    }
  }

  // Click Save & Send button
  async saveAndSend(saveAndSendButton) {
    await this.page.getByRole('button', { name: saveAndSendButton }).click();
  }

  // Confirm send action in popup
  async confirmSend(confirmSendButton) {
    await this.page.getByRole('button', { name: confirmSendButton }).click();
  }

  // Click Send Invoice button
  async clickSendInvoice(sendInvoiceButton) {
    await this.page.getByRole('button', { name: sendInvoiceButton }).click();
  }

  // Choose "Send with Supporting" option
  async selectSendWithSupporting(sendWithSupportingOption) {
    await this.page.getByText(sendWithSupportingOption).click();
  }

  // Wait for a success message to appear
  async waitForSuccessMessage(successMessage) {
    await this.page.getByText(successMessage).click();
  }

  // Get success message locator (for expect check)
  getSuccessText(successMessage) {
    return this.page.getByText(successMessage);
  }

  // Return rowgroup section (table rows)
  getRowgroup(rowgroupRole) {
    return this.page.getByRole(rowgroupRole);
  }
}
