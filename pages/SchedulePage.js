export class SchedulePage {
  constructor(page) {
    this.page = page;
  }

  async openSchedulesMenu(menuText) {
    await this.page.getByText(menuText).click();
  }

  async openSchedulesSubmenu(menuLabel, menuText) {
    await this.page.getByLabel(menuLabel).getByText(menuText).click();
  }

  async clickAddSchedule(addButton) {
    await this.page.getByRole('button', { name: addButton }).click();
  }

  async enterTitle(title) {
    const textbox = this.page.getByRole('textbox');
    await textbox.click();
    await textbox.fill(title);
  }

  async selectCustomer(comboName, customer) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('option', { name: customer }).click();
  }

  async selectUser(comboName, user) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('listbox').getByText(user).click();
  }

  async selectEquipment(comboName, equipment) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('option', { name: equipment }).click();
  }

  async selectSupportType(comboName, supportType) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('option', { name: supportType }).click();
  }

  async selectAssignee(comboName, assignee) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    // Choose ONLY from the dropdown (listbox) to avoid ambiguity
    await this.page.getByRole('listbox').getByText(assignee).click();
  }

  async selectAccountable(comboName, accountable) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('listbox').getByText(accountable).click();
  }

  async selectServiceType(comboName, serviceType) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('option', { name: serviceType }).click();
  }

  async selectSLA(comboName, sla) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('option', { name: sla }).click();
  }

  async setRecurrence(comboName, option) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('option', { name: option }).click();
  }

  async openDatePicker(dateButton) {
    await this.page.getByRole('button', { name: dateButton }).click();
  }

  async pickDate(date) {
    await this.page.getByRole('gridcell', { name: String(date) }).click();
  }

  async submit(submitButton) {
    await this.page.getByRole('button', { name: submitButton }).click();
  }

  getSuccessMessage(selector) {
    return this.page.locator(selector);
  }

  async clickOK(okButton) {
    await this.page.getByRole('button', { name: okButton }).click();
  }
}
