import { entity } from '../utils/entity/entity.js';

export class InvoicesPage {
  constructor(page) {
    this.page = page;

    // ---------- MAIN NAV ----------
    this.menuLabel = (label) => page.getByLabel(label, { exact: true });

    // ---------- BUTTONS ----------
    this.roleButton = (btn) => page.getByRole('button', { name: btn });
    this.saveAndSendButton = (btn) => page.getByRole('button', { name: btn });
    this.nextButton = (btn) => page.getByRole('button', { name: btn });

    // ---------- COMBOBOXES & OPTIONS ----------
    this.combobox = (name) => page.getByRole('combobox', { name });
    this.option = (value) => page.getByRole('option', { name: value });

    // ---------- TEXTBOXES & PLACEHOLDERS ----------
    this.textbox = (name) => page.getByRole('textbox', { name });
    this.placeholder = (ph) => page.getByPlaceholder(ph);

    // ---------- GRID & DATE PICKER ----------
    this.gridcell = (cell) => page.getByRole('gridcell', { name: cell });

    // ---------- GENERAL LOCATORS ----------
    this.textByContent = (content) => page.getByText(content);

    // ---------- CANVAS (for signature, etc.) ----------
    this.canvas = () => page.locator('canvas');

    // ---------- SUCCESS MESSAGE ----------
    this.successMsg = (msg) => page.getByText(msg);
    this.successRoleMsg = (role) => page.getByRole(role);

    // ---------- TABLE ROWGROUP ----------
    this.rowgroupByRole = (role) => page.getByRole(role);
  }

  // ---------- MENU ----------
  async openInvoicesMenu(menuLabel = entity('invoice')) {
    await this.menuLabel(menuLabel).click();
  }

  // ---------- INVOICE WORKFLOW ----------
  async openInvoiceByTitle(invoiceTitle) {
    await this.textByContent(invoiceTitle).click();
  }

  async clickCreateInvoice(createInvoiceButton = entity('invoice', 'createButton')) {
    await this.roleButton(createInvoiceButton).click();
  }

  async selectTicket(ticketCombobox, ticketOption) {
    await this.combobox(ticketCombobox).click();
    await this.option(ticketOption).click();
  }

  async selectServiceReport(serviceReportCombobox, serviceReportOption) {
    await this.combobox(serviceReportCombobox).click();
    await this.option(serviceReportOption).click();
  }

  async pickDate(chooseDateButton, dateGridcell) {
    await this.roleButton(chooseDateButton).click();
    await this.gridcell(dateGridcell).click();
  }

  async selectBillingAddress(billingAddressCombobox, billingAddressOption) {
    await this.combobox(billingAddressCombobox).click();
    await this.option(billingAddressOption).click();
  }

  async fillPONumber(poNumberTextbox, poNumber) {
    await this.textbox(poNumberTextbox).click();
    await this.textbox(poNumberTextbox).fill(poNumber);
  }

  async fillNotes(notesTextbox, notes) {
    await this.textbox(notesTextbox).click();
    await this.textbox(notesTextbox).fill(notes);
  }

  async clickNext(nextButton) {
    await this.nextButton(nextButton).click();
  }

  async canvasClicks(canvasClicks) {
    for (const pos of canvasClicks) {
      await this.canvas().click({ position: pos });
    }
  }

  async saveAndSend(saveAndSendButton) {
    await this.saveAndSendButton(saveAndSendButton).click();
  }

  async confirmSend(confirmSendButton) {
    await this.roleButton(confirmSendButton).click();
  }

  async clickSendInvoice(sendInvoiceButton) {
    await this.roleButton(sendInvoiceButton).click();
  }

  async selectSendWithSupporting(sendWithSupportingOption) {
    await this.textByContent(sendWithSupportingOption).click();
  }

  async waitForSuccessMessage(successMessage) {
    await this.successMsg(successMessage).click();
  }

  getSuccessText(successMessage) {
    return this.successMsg(successMessage);
  }

  getRowgroup(rowgroupRole) {
    return this.rowgroupByRole(rowgroupRole);
  }
}
