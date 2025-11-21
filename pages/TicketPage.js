export class TicketPage {
  constructor(page) { 
    this.page = page; 
  }

  // ---------- MENU ----------
  async openTicketsMenu(menuLabel) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  // ---------- CREATE TICKET ----------
  async clickNewTicket(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }

  async selectCustomer(customerCombo, customer) {
    await this.page.getByRole('combobox', { name: customerCombo }).click();
    await this.page.getByRole('option', { name: customer }).click();
  }

  async selectUser(userCombo, userOption) {
    await this.page.getByRole('combobox', { name: userCombo }).click();
    await this.page.getByRole('option', { name: userOption }).click();
  }

  async selectEquipment(equipmentCombo, equipmentOption) {
    await this.page.getByRole('combobox', { name: equipmentCombo }).click();
    await this.page.getByRole('option', { name: equipmentOption }).click();
  }

  async selectAssignee(assigneeCombo, assigneeOption) {
    await this.page.getByRole('combobox', { name: assigneeCombo }).click();
    await this.page.getByRole('option', { name: assigneeOption }).click();
  }

  async openDatePicker(dateButton) {
    await this.page.getByRole('button', { name: dateButton }).click();
  }

  async pickDate(date) {
    await this.page.getByRole('gridcell', { name: String(date) }).click();
  }

  async selectPriority(priorityCombo, priorityOption) {
    await this.page.getByRole('combobox', { name: priorityCombo }).click();
    await this.page.getByRole('option', { name: priorityOption }).click();
  }

  async enterTicketTitle(ticketTitle) {
    const textbox = this.page.getByRole('textbox');
    await textbox.click();
    await textbox.fill(ticketTitle);
  }

  async enterTicketDescription(descriptionSelector, description) {
    await this.page.locator(descriptionSelector).click();
    await this.page.locator(descriptionSelector).fill(description);
  }

  async submit(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }

  getSuccessMessage(alertRole) {
    return this.page.getByRole(alertRole);
  }

  async clickOK(okButton) {
    await this.page.getByRole('button', { name: okButton }).click();
  }

  // ---------- TICKET LIST ----------
  async openTicketByTitle(ticketTitle) {
    await this.page.getByText(ticketTitle).first().click();
  }

  async openTicketByNumber(ticketNumber) {
    await this.page.getByText(ticketNumber, { exact: true }).click();
  }

  // ---------- UPDATE STATUS ----------
  async changeStatus(statusLabel, statusOption) {
    await this.page.getByLabel(statusLabel).click();
    await this.page.getByText(statusOption, { exact: true }).click();
  }

  // ---------- EDIT ASSIGNEE ----------
  async clickEditAssignee(editBtnIndex) {
    await this.page.getByRole('button', { name: 'Edit' }).nth(editBtnIndex).click();
  }

  async changeAssignee(assigneeCombobox, assigneeOption) {
    await this.page.getByRole('combobox', { name: assigneeCombobox }).click();
    await this.page.getByRole('option', { name: assigneeOption }).click();
  }

  async saveTicket(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }

  // ---------- MANAGE VIEW ----------
  async clickManageView(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }

  async openGroupByCombobox(comboboxName) {
    await this.page.getByRole('combobox', { name: comboboxName }).click();
  }

  async selectGroupByOption(optionName) {
    await this.page.getByRole('option', { name: optionName }).click();
  }

  async saveManageView(buttonName) {
    await this.page.getByRole('button', { name: buttonName, exact: true }).click();
  }

  // ---------- MANAGE COLUMNS ----------
  async openColumnsCombobox(columnsCombobox) {
    await this.page.getByRole('combobox', { name: columnsCombobox }).click();
  }

  async toggleColumnCheckbox(optionName, shouldCheck = true) {
    const option = this.page.getByRole('option', { name: optionName });
    const checkbox = option.getByRole('checkbox');
    if (shouldCheck) {
      await checkbox.check();
    } else {
      await checkbox.uncheck();
    }
  }

  async clickColumnOption(optionName) {
    await this.page.getByRole('option', { name: optionName }).click();
  }

  // ---------- VIEW SWITCH ----------
  async switchToBoardView(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }

  async switchToTableView(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }

  // ---------- COLUMN FILTER ----------
  async openCustomerColumnMenu(ariaLabel) {
    await this.page.getByLabel(ariaLabel, { exact: true }).click();
  }

  async openCustomerColumnHeader(headerText, headerIndex) {
    await this.page.locator('div')
      .filter({ hasText: new RegExp(`^${headerText}$`) })
      .nth(headerIndex)
      .click();
  }

  async openFilterDialog(filterText) {
    await this.page.getByText(filterText).click();
  }

  async fillFilterValue(textboxName, filterValue) {
    await this.page.getByRole('textbox', { name: textboxName }).click();
    await this.page.getByRole('textbox', { name: textboxName }).fill(filterValue);
  }

  // ---------- ATTACHMENTS ----------
  async goToAttachmentsTab(tabLabel, tabText) {
    await this.page.getByLabel(tabLabel).getByText(tabText).click();
  }

  async clickAttachmentButton(buttonLabel) {
    await this.page.getByRole('button', { name: buttonLabel }).click();
  }

  async activateDropRegion(dropText) {
    await this.page.getByText(dropText).click();
  }

  async uploadAttachment(filePath) {
    await this.page.locator('input[type="file"]').setInputFiles(filePath);
  }

  async clickUpload(uploadButton) {
    await this.page.getByRole('button', { name: uploadButton }).click();
  }

  // ---------- THREADS ----------
  async goToThreadsTab(tabLabel, tabText) {
    await this.page.getByLabel(tabLabel).getByText(tabText).click();
  }

  async fillNoteEditor(selector, noteText) {
    await this.page.locator(selector).click();
    await this.page.locator(selector).fill(noteText);
  }

  async postInternalNote(postButton) {
    await this.page.getByRole('button', { name: postButton }).click();
  }
}
