export class AppointmentsPage {
  constructor(page) {
    this.page = page;

    // ---------- MAIN NAV / VIEWS ----------
    this.appointmentsMenuByLabel = (label) => page.getByLabel(label);
    this.listViewByLabel = (label) => page.getByLabel(label);
    this.editAppointmentByLabel = (label) => page.getByLabel(label);
    this.deleteAppointmentByLabel = (label) => page.getByLabel(label);
  // ---------- DELETE CONFIRMATION ----------
  this.confirmDeleteBtn = page
  .getByRole('dialog')
  .getByRole('button', { name: 'Delete' });

  
    // ---------- GENERIC CONTROLS ----------
    this.buttonByName = (name, opts) =>
      page.getByRole('button', { name, ...opts });
    this.textboxByLabel = (name) =>
      page.getByRole('textbox', { name });
    this.comboboxByLabel = (name) =>
      page.getByRole('combobox', { name });
    this.optionByName = (name, opts) =>
      page.getByRole('option', { name, ...opts });
    this.gridcellByName = (name) =>
      page.getByRole('gridcell', { name });

    this.descriptionBySelector = (selector) => page.locator(selector);
    this.divByExactText = (text) =>
      page.locator('div').filter({ hasText: new RegExp(`^${text}$`) });

    this.listboxByIndex = (index) =>
      page.locator('[role=listbox]').nth(index);

    this.successMessageBySelector = (selector) => page.locator(selector);
    this.dialogByRole = (role) => page.getByRole(role);
  }

  // ---------- NAVIGATION / OPEN FORMS ----------

  async openAppointmentsMenu(label) {
    await this.appointmentsMenuByLabel(label).first().click();
  }

  async clickAddAppointment(buttonText) {
    await this.buttonByName(buttonText, { exact: true }).click();
  }

  // ---------- TITLE & DESCRIPTION ----------

  async fillTitle(titleLabel, valueA, valueFinal) {
    const titleInput = this.textboxByLabel(titleLabel);
    await titleInput.click();
    await titleInput.press('CapsLock');
    await titleInput.fill(valueA);
    await titleInput.press('CapsLock');
    await titleInput.fill(valueFinal);
  }

  async fillDescription(selector, valueA, valueFinal) {
    const desc = this.descriptionBySelector(selector);
    await desc.click();
    await desc.press('CapsLock');
    await desc.fill(valueA);
    await desc.press('CapsLock');
    await this.divByExactText(valueA).nth(1).fill(valueFinal);
  }

  // ---------- START / END DATE-TIME ----------

  async selectStartDate(startDateButton, startDateGridcell, startMinutesOption, okButton) {
    await this.appointmentsMenuByLabel(startDateButton).first().click();
    await this.gridcellByName(startDateGridcell).click();
    // await this.page.getByRole('gridcell', { name: '28' }).click();
    await this.page.getByRole('option', { name: '6 hours' }).click({ force: true });
    await this.page.getByRole('option', { name: '30 minutes'}).click({ force: true });
    // await this.optionByName(startMinutesOption, { exact: true }).click();
    await this.buttonByName(okButton).click();
  }

  async selectEndDate(endDateButton, endHoursOption, endMinutesOption, endPeriodOption, okButton) {
    await this.appointmentsMenuByLabel(endDateButton).nth(1).click();
    await this.page.getByRole('option', { name: '7 hours' }).click({ force: true });
    await this.page.getByRole('option', { name: '30 minutes'}).click({ force: true });

    // const hourListbox = this.listboxByIndex(0);
    // await hourListbox.getByRole('option', { name: endHoursOption, exact: true }).click();
    // const minuteListbox = this.listboxByIndex(1);
    // await minuteListbox.getByRole('option', { name: endMinutesOption, exact: true }).click();

    // const meridiemListbox = this.listboxByIndex(2);
    // await meridiemListbox.getByRole('option', { name: endPeriodOption }).click();

    await this.buttonByName(okButton).click();
  }

  // ---------- DROPDOWNS / COMBOBOXES ----------

  async selectTimeZone(comboBoxLabel, fillValue, optionValue) {
    const combo = this.comboboxByLabel(comboBoxLabel);
    await combo.click();
    await combo.fill(fillValue);
    await this.optionByName(optionValue).click();
  }

  async selectTicket(comboBoxLabel, optionValue) {
    await this.comboboxByLabel(comboBoxLabel).click();
    await this.optionByName(optionValue).click();
  }

  async selectServiceReport(divLabel, optionValue) {
    await this.divByExactText(divLabel).click();
    await this.optionByName(optionValue).click();
  }

  async selectCustomerLocation(comboBoxLabel, optionValue) {
    await this.comboboxByLabel(comboBoxLabel).click();
    await this.optionByName(optionValue).click();
  }

  async selectAssignee(comboBoxLabel, optionValue) {
    await this.comboboxByLabel(comboBoxLabel).click();
    await this.optionByName(optionValue).click();
  }

  // ---------- SUBMIT / DIALOGS ----------

  async clickSubmit(buttonName) {
    await this.buttonByName(buttonName).click();
  }

  getSuccessMessage(selector) {
    return this.successMessageBySelector(selector);
  }

  async clickOK(buttonName) {
    await this.buttonByName(buttonName).click();
  }

  getErrorDialog(role) {
    return this.dialogByRole(role);
  }

  // ---------- LIST VIEW / EDIT ----------

  async switchToListView(listViewLabel) {
    await this.listViewByLabel(listViewLabel).click();
  }

  async clickEditAppointment(editLabel) {
    await this.editAppointmentByLabel(editLabel).first().click();
  }
  async clickDeleteAppointment(deleteLabel) {
    await this.deleteAppointmentByLabel(deleteLabel).first().click();
  }
  async confirmDelete() {
    await this.page.getByRole('dialog').waitFor();
    await this.confirmDeleteBtn.click();
  }
  async updateTitle(titleLabel, newTitle) {
    const titleInput = this.textboxByLabel(titleLabel);
    await titleInput.click();
    await titleInput.fill(newTitle);
  }

  async updateCustomerLocation(comboLabel, option) {
    await this.comboboxByLabel(comboLabel).click();
    await this.optionByName(option).click();
  }

  async clickUpdate(updateButton) {
    await this.buttonByName(updateButton).click();
  }
}
