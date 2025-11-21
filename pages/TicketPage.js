export class TicketPage {
  constructor(page) { this.page = page; }

  async openTicketsMenu(menuLabel, menuText) {
    await this.page.getByLabel(menuLabel).getByText(menuText).click();
  }

  async clickNewTicket(newTicketButton) {
    await this.page.getByRole('button', { name: newTicketButton }).click();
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

  async submit(submitButton) {
    await this.page.getByRole('button', { name: submitButton }).click();
  }

  getSuccessMessage(alertRole) {
    return this.page.getByRole(alertRole);
  }

  async clickOK(okButton) {
    await this.page.getByRole('button', { name: okButton }).click();
  }

   async openTicketsMenu(menuLabel, menuText) {
    await this.page.getByText(menuText).click();
    await this.page.getByLabel(menuLabel).click();
  }

  async openTicketByTitle(ticketTitle) {
    await this.page.getByText(ticketTitle).first().click();
  }

  async changeStatus(statusLabel, statusOption) {
    await this.page.getByLabel(statusLabel).click();
    await this.page.getByText(statusOption, { exact: true }).click();
  }

  getSuccessMessage(alertRole) {
    return this.page.getByRole(alertRole);
  }

  async openTicketsMenu(menuLabel) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  async openTicketByTitle(ticketTitle) {
    await this.page.getByText(ticketTitle).first().click();
  }

  async clickEditAssignee(editBtnIndex) {
    await this.page.getByRole('button', { name: 'Edit' }).nth(editBtnIndex).click();
  }

  async changeAssignee(assigneeCombobox, assigneeOption) {
    await this.page.getByRole('combobox', { name: assigneeCombobox }).click();
    await this.page.getByRole('option', { name: assigneeOption }).click();
  }

  async saveTicket(saveButton) {
    await this.page.getByRole('button', { name: saveButton }).click();
  }

  getSuccessMessage(alertRole) {
    return this.page.getByRole(alertRole);
  }

   async openTicketsMenu(menuLabel) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  async clickNewTicket(newTicketButton) {
    await this.page.getByRole('button', { name: newTicketButton }).click();
  }

  async submit(submitButton) {
    await this.page.getByRole('button', { name: submitButton }).click();
  }

  getSuccessMessage(alertRole) {
    return this.page.getByRole(alertRole);
  }

  async openTicketsMenu(menuLabel) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  async clickManageView(manageViewButton) {
    await this.page.getByRole('button', { name: manageViewButton }).click();
  }

  async openGroupByCombobox(groupByCombobox) {
    await this.page.getByRole('combobox', { name: groupByCombobox }).click();
  }

  async selectGroupByOption(groupByOption) {
    await this.page.getByRole('option', { name: groupByOption }).click();
  }

  async saveManageView(saveButton) {
    await this.page.getByRole('button', { name: saveButton, exact: true }).click();
  }

  getSuccessMessage(alertRole) {
    return this.page.getByRole(alertRole);
  }

  async openTicketsMenu(menuLabel) {
    await this.page.getByLabel(menuLabel).click();
  }

  async clickManageView(manageViewButton) {
    await this.page.getByRole('button', { name: manageViewButton }).click();
  }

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

  async saveManageView(saveButton) {
    await this.page.getByRole('button', { name: saveButton, exact: true }).click();
  }

  getSuccessMessage(alertRole) {
    return this.page.getByRole(alertRole);
  }

  async switchToBoardView(boardViewButton) {
    await this.page.getByRole('button', { name: boardViewButton }).click();
  }

  async switchToTableView(tableViewButton) {
    await this.page.getByRole('button', { name: tableViewButton }).click();
  }

  async openCustomerColumnMenu(customerColumnMenuAria) {
    await this.page.getByLabel(customerColumnMenuAria, { exact: true }).click();
  }
  async openCustomerColumnHeader(headerText, headerIndex) {
    await this.page.locator('div').filter({ hasText: new RegExp(`^${headerText}$`) }).nth(headerIndex).click();
  }
  async openFilterDialog(filterText) {
  await this.page.getByText(filterText).click();
}

async fillFilterValue(filterTextbox, filterValue) {
  await this.page.getByRole('textbox', { name: filterTextbox }).click();
  await this.page.getByRole('textbox', { name: filterTextbox }).fill(filterValue);
}

async openTicketsMenu(menuLabel) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  async switchToTableView(buttonLabel) {
    await this.page.getByRole('button', { name: buttonLabel }).click();
  }

  async openTicketByNumber(ticketNumber) {
    await this.page.getByText(ticketNumber, { exact: true }).click();
  }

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
async openTicketByNumber(ticketNumber) {
    await this.page.getByText(ticketNumber, { exact: true }).click();
  }

  async goToThreadsTab(tabLabel, tabText) {
    await this.page.getByLabel(tabLabel).getByText(tabText).click();
  }

  async fillNoteEditor(editorSelector, noteText) {
    await this.page.locator(editorSelector).click();
    await this.page.locator(editorSelector).fill(noteText);
  }

  async postInternalNote(postButton) {
    await this.page.getByRole('button', { name: postButton }).click();
  }

}
