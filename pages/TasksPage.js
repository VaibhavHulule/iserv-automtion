export class TasksPage {
  constructor(page) {
    this.page = page;
  }

  // ---------------------- TASK LIST ----------------------
  async openTasks(label) {
    await this.page.getByLabel(label).click();
  }

  async openTaskRow(rowText, viewLabel) {
    await this.page
      .getByRole('row', { name: rowText })
      .getByLabel(viewLabel)
      .click();
  }

  // ---------------------- CREATE TASK ----------------------
  async clickAddTask(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }

  async fillTitle(titleLabel, titleValue) {
    await this.page.getByRole('textbox', { name: titleLabel }).fill(titleValue);
  }

  async fillDescription(selector, text) {
    await this.page.locator(selector).fill(text);
  }

  async selectAssignee(comboboxName, optionName) {
    await this.page.getByRole('combobox', { name: comboboxName }).click();
    await this.page.getByRole('option', { name: optionName }).click();
  }

  async selectTicket(comboboxName, optionName) {
    await this.page.getByRole('combobox', { name: comboboxName }).click();
    await this.page.getByRole('option', { name: optionName }).click();
  }

  async pickDueDate(buttonLabel, dateValue) {
    await this.page.getByRole('button', { name: buttonLabel }).click();
    await this.page.getByRole('gridcell', { name: dateValue }).click();
  }

  async clickSave(saveBtnName) {
    await this.page.getByRole('button', { name: saveBtnName, exact: true }).click();
  }

  // ---------------------- SUCCESS MESSAGES ----------------------
  getSuccessMessage(dialogSelector) {
    return this.page.locator(dialogSelector);
  }

  async clickOK(okBtnName) {
    await this.page.getByRole('button', { name: okBtnName }).click();
  }

  // ---------------------- EDIT TASK ----------------------
  async clickEdit(buttonName, index) {
    await this.page.getByRole('button', { name: buttonName }).nth(index).click();
  }

  async changeAssignee(comboboxName, optionName) {
    await this.page.getByRole('combobox', { name: comboboxName }).click();
    await this.page.getByRole('option', { name: optionName }).click();
  }

  getSuccessAlert(alertRole) {
    return this.page.getByRole(alertRole);
  }
}
