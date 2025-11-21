export class SchedulePage {
  constructor(page) {
    this.page = page;
  }

  // Clicks the main Schedules menu item
  async openSchedulesMenu(menuText) {
    await this.page.getByText(menuText).click();
  }

  // Opens a submenu under Schedules using label + text
  async openSchedulesSubmenu(menuLabel, menuText) {
    await this.page.getByLabel(menuLabel).getByText(menuText).click();
  }

  // Clicks the "Add Schedule" button
  async clickAddSchedule(addButton) {
    await this.page.getByRole('button', { name: addButton }).click();
  }

  // Enters schedule title
  async enterTitle(title) {
    const textbox = this.page.getByRole('textbox');
    await textbox.click();
    await textbox.fill(title);
  }

  // Selects Customer from dropdown
  async selectCustomer(comboName, customer) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('option', { name: customer }).click();
  }

  // Selects User from dropdown (works inside listbox)
  async selectUser(comboName, user) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('listbox').getByText(user).click();
  }

  // Selects equipment from dropdown
  async selectEquipment(comboName, equipment) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('option', { name: equipment }).click();
  }

  // Selects support type like Preventive, Breakdown, etc.
  async selectSupportType(comboName, supportType) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('option', { name: supportType }).click();
  }

  // Selects Assignee from listbox
  async selectAssignee(comboName, assignee) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('listbox').getByText(assignee).click();
  }

  // Selects Accountable user from listbox
  async selectAccountable(comboName, accountable) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('listbox').getByText(accountable).click();
  }

  // Selects Service Type from dropdown
  async selectServiceType(comboName, serviceType) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('option', { name: serviceType }).click();
  }

  // Selects SLA from dropdown
  async selectSLA(comboName, sla) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('option', { name: sla }).click();
  }

  // Selects recurrence (Daily / Weekly / Monthly)
  async setRecurrence(comboName, option) {
    await this.page.getByRole('combobox', { name: comboName }).click();
    await this.page.getByRole('option', { name: option }).click();
  }

  // Opens date picker
  async openDatePicker(dateButton) {
    await this.page.getByRole('button', { name: dateButton }).click();
  }

  // Picks a date cell from the calendar
  async pickDate(date) {
    await this.page.getByRole('gridcell', { name: String(date) }).click();
  }

  // Clicks Submit / Save button
  async submit(submitButton) {
    await this.page.getByRole('button', { name: submitButton }).click();
  }

  // Returns the success message locator
  getSuccessMessage(selector) {
    return this.page.locator(selector);
  }

  // Clicks OK button on modal
  async clickOK(okButton) {
    await this.page.getByRole('button', { name: okButton }).click();
  }
}
