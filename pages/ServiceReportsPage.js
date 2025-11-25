export class ServiceReportsPage {
  constructor(page) { this.page = page; }

  async openServiceReportsMenu(menuLabel) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  async clickCreateServiceReport(createButton) {
    await this.page.getByRole('button', { name: createButton, exact: true }).click();
  }

  async selectReportType(reportTypeCombobox, reportTypeOption) {
    await this.page.getByRole('combobox', { name: reportTypeCombobox }).click();
    await this.page.getByRole('option', { name: reportTypeOption }).click();
  }

  async fillReportName(nameTextbox, reportName) {
    const textbox = this.page.getByRole('textbox', { name: nameTextbox });
    await textbox.click();
    await textbox.fill(reportName);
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

  async save(saveButton) {
    await this.page.getByRole('button', { name: saveButton }).click();
  }

  async openServiceReportsMenu(menuLabel) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  async clickAddWorkLog(addWorkLogButton) {
    await this.page.getByRole('button', { name: addWorkLogButton }).click();
  }

  async fillWorkLogHours(hoursPlaceholder, hoursValue) {
    await this.page.getByPlaceholder(hoursPlaceholder).click();
    await this.page.getByPlaceholder(hoursPlaceholder).fill(hoursValue);
  }

  async fillDescription(descriptionTextbox, description) {
    const textbox = this.page.getByRole('textbox', { name: descriptionTextbox });
    await textbox.click();
    await textbox.fill(description);
  }

  async saveAndClose(saveCloseButton) {
    await this.page.getByRole('button', { name: saveCloseButton }).click();
  }

  getSuccessMessage(alertRole) {
    return this.page.getByRole(alertRole);
  }
  async openServiceReportsMenu(menuLabel) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  async clickFilterByText(filterLocator, filterText) {
  const regexPattern = filterText.startsWith('/') && filterText.endsWith('/')
    ? filterText.slice(1, -1) // Remove slashes if present
    : filterText;
  await this.page.locator(filterLocator).filter({ hasText: new RegExp(regexPattern) }).first().click();
}


  async openReportByTitle(reportTitle) {
    await this.page.getByText(reportTitle).click();
  }

  async clickAddMaterialsExpenses(addMaterialsButton) {
    await this.page.getByRole('button', { name: addMaterialsButton }).click();
  }

 async selectExpenseItem(itemCombobox, itemOption) {
  await this.page.getByRole('combobox', { name: itemCombobox }).first().click();
  // Only search for the item in an actual dropdown (listbox)
  await this.page.getByRole('listbox').getByText(itemOption, { exact: true }).click();
}


  async fillExpenseQuantity(quantityPlaceholder, quantityValue) {
    await this.page.getByPlaceholder(quantityPlaceholder).click();
    await this.page.getByPlaceholder(quantityPlaceholder).fill(quantityValue);
  }

  async fillDescription(descriptionTextbox, description) {
    const textbox = this.page.getByRole('textbox', { name: descriptionTextbox });
    await textbox.click();
    await textbox.fill(description);
  }

  async saveAndClose(saveCloseButton) {
    await this.page.getByRole('button', { name: saveCloseButton }).click();
  }

  getSuccessMessageInRoot(rootLocator) {
    return this.page.locator(rootLocator);
  }
  async openServiceReportsMenu(menuLabel) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  async clickFilterByText(filterLocator, filterText) {
    await this.page.locator(filterLocator).filter({ hasText: new RegExp(filterText) }).first().click();
  }

  async openReportByTitle(reportTitle) {
    await this.page.getByText(reportTitle).click();
  }

  async canvasClicks(canvasClicks) {
    for (const pos of canvasClicks) {
      await this.page.locator('canvas').click({ position: pos });
    }
  }

  async submitForApproval(submitButton) {
    await this.page.getByRole('button', { name: submitButton }).click();
  }

  getSuccessMessage(alertRole) {
    return this.page.getByRole(alertRole);
  }
}
