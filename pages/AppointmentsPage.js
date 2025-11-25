export class AppointmentsPage {
  constructor(page) {
    this.page = page;
  }

  async openAppointmentsMenu(label) {
    await this.page.getByLabel(label).click();
  }

  async clickAddAppointment(buttonText) {
    await this.page.getByRole('button', { name: buttonText, exact: true }).click();
  }

  async fillTitle(titleLabel, valueA, valueFinal) {
    await this.page.getByRole('textbox', { name: titleLabel }).click();
    await this.page.getByRole('textbox', { name: titleLabel }).press('CapsLock');
    await this.page.getByRole('textbox', { name: titleLabel }).fill(valueA);
    await this.page.getByRole('textbox', { name: titleLabel }).press('CapsLock');
    await this.page.getByRole('textbox', { name: titleLabel }).fill(valueFinal);
  }

  async fillDescription(selector, valueA, valueFinal) {
    await this.page.locator(selector).click();
    await this.page.locator(selector).press('CapsLock');
    await this.page.locator(selector).fill(valueA);
    await this.page.locator(selector).press('CapsLock');
    await this.page.locator('div').filter({ hasText: new RegExp(`^${valueA}$`) }).nth(1).fill(valueFinal);
  }

  async selectStartDate(startDateButton, startDateGridcell, startMinutesOption, okButton) {
  await this.page.getByLabel(startDateButton).first().click();
  await this.page.getByRole('gridcell', { name: startDateGridcell }).click();
  await this.page.getByRole('option', { name: startMinutesOption, exact: true }).click();
  await this.page.getByRole('button', { name: okButton }).click();
}

async selectEndDate(endDateButton, endHoursOption, endMinutesOption, endPeriodOption, okButton) {
  await this.page.getByLabel(endDateButton).nth(1).click();

  const hourListbox = this.page.locator('[role=listbox]').first();
  await hourListbox.getByRole('option', { name: endHoursOption, exact: true }).click();

  const minuteListbox = this.page.locator('[role=listbox]').nth(1);
  await minuteListbox.getByRole('option', { name: endMinutesOption, exact: true }).click();

  const meridiemListbox = this.page.locator('[role=listbox]').nth(2);
  await meridiemListbox.getByRole('option', { name: endPeriodOption }).click();

  await this.page.getByRole('button', { name: okButton }).click();
}


  async selectTimeZone(comboBoxLabel, fillValue, optionValue) {
    await this.page.getByRole('combobox', { name: comboBoxLabel }).click();
    await this.page.getByRole('combobox', { name: comboBoxLabel }).fill(fillValue);
    await this.page.getByRole('option', { name: optionValue }).click();
  }

  async selectTicket(comboBoxLabel, optionValue) {
    await this.page.getByRole('combobox', { name: comboBoxLabel }).click();
    await this.page.getByRole('option', { name: optionValue }).click();
  }

  async selectServiceReport(divLabel, optionValue) {
    await this.page.locator('div').filter({ hasText: new RegExp(`^${divLabel}$`) }).click();
    await this.page.getByRole('option', { name: optionValue }).click();
  }

  async selectCustomerLocation(comboBoxLabel, optionValue) {
    await this.page.getByRole('combobox', { name: comboBoxLabel }).click();
    await this.page.getByRole('option', { name: optionValue }).click();
  }

  async selectAssignee(comboBoxLabel, optionValue) {
  await this.page.getByRole('combobox', { name: comboBoxLabel }).click();
  await this.page.getByRole('option', { name: optionValue }).click();
}


  async clickSubmit(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }

  getSuccessMessage(selector) {
    return this.page.locator(selector);
  }

  async clickOK(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }
async switchToListView(listViewLabel) {
    await this.page.getByLabel(listViewLabel).click();
  }

  async clickEditAppointment(editLabel) {
    await this.page.getByLabel(editLabel).first().click();
  }

  async updateTitle(titleLabel, newTitle) {
    await this.page.getByRole('textbox', { name: titleLabel }).click();
    await this.page.getByRole('textbox', { name: titleLabel }).fill(newTitle);
  }

  async updateCustomerLocation(comboLabel, option) {
    await this.page.getByRole('combobox', { name: comboLabel }).click();
    await this.page.getByRole('option', { name: option }).click();
  }

  async clickUpdate(updateButton) {
    await this.page.getByRole('button', { name: updateButton }).click();
  }

  getSuccessMessage(selector) {
    return this.page.locator(selector);
  }

getErrorDialog(role) {
  return this.page.getByRole(role);
}

}
