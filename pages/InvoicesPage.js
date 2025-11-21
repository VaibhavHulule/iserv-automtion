export class InvoicesPage {
  constructor(page) { this.page = page; }

  async openInvoicesMenu(menuLabel) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  async clickCreateInvoice(createInvoiceButton) {
    await this.page.getByRole('button', { name: createInvoiceButton }).click();
  }

  async selectTicket(ticketCombobox, ticketOption) {
    await this.page.getByRole('combobox', { name: ticketCombobox }).click();
    await this.page.getByRole('option', { name: ticketOption }).click();
  }

  async selectServiceReport(serviceReportCombobox, serviceReportOption) {
    await this.page.getByRole('combobox', { name: serviceReportCombobox }).click();
    await this.page.getByRole('option', { name: serviceReportOption }).click();
  }

  async pickDate(chooseDateButton, dateGridcell) {
    await this.page.getByRole('button', { name: chooseDateButton }).click();
    await this.page.getByRole('gridcell', { name: dateGridcell }).click();
  }

  async selectBillingAddress(billingAddressCombobox, billingAddressOption) {
    await this.page.getByRole('combobox', { name: billingAddressCombobox }).click();
    await this.page.getByRole('option', { name: billingAddressOption }).click();
  }

  async fillPONumber(poNumberTextbox, poNumber) {
    const textbox = this.page.getByRole('textbox', { name: poNumberTextbox });
    await textbox.click();
    await textbox.fill(poNumber);
  }

  async fillNotes(notesTextbox, notes) {
    const textbox = this.page.getByRole('textbox', { name: notesTextbox });
    await textbox.click();
    await textbox.fill(notes);
  }

  async clickNext(nextButton) {
    await this.page.getByRole('button', { name: nextButton }).click();
  }

  async canvasClicks(canvasClicks) {
    for (const pos of canvasClicks) {
      await this.page.locator('canvas').click({ position: pos });
    }
  }

  async saveAndSend(saveAndSendButton) {
    await this.page.getByRole('button', { name: saveAndSendButton }).click();
  }

  async confirmSend(confirmSendButton) {
    await this.page.getByRole('button', { name: confirmSendButton }).click();
  }

  getRowgroup(rowgroupRole) {
    return this.page.getByRole(rowgroupRole);
  }

  async openInvoicesMenu(menuLabel) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  async openInvoiceByTitle(invoiceTitle) {
    await this.page.getByText(invoiceTitle).click();
  }

  async clickSendInvoice(sendInvoiceButton) {
    await this.page.getByRole('button', { name: sendInvoiceButton }).click();
  }

  async selectSendWithSupporting(sendWithSupportingOption) {
    await this.page.getByText(sendWithSupportingOption).click();
  }

  async waitForSuccessMessage(successMessage) {
    await this.page.getByText(successMessage).click();
  }

  getSuccessText(successMessage) {
    return this.page.getByText(successMessage);
  }

}
