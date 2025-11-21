import {test, expect} from '@playwright/test';
import { LoginPage } from "./LoginPage";
export class TasksPage {
  constructor(page) {
    this.page = page;
  }

  async openTasks(label) {
    await this.page.getByLabel(label).click();
  }

  async clickAddTask(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }

  async fillTitle(titleFieldName, titleText) {
    await this.page.getByRole('textbox', { name: titleFieldName }).fill(titleText);
  }

  async fillDescription(descriptionSelector, text) {
    await this.page.locator(descriptionSelector).fill(text);
  }

  async selectAssignee(comboboxName, optionName) {
    await this.page.getByRole('combobox', { name: comboboxName }).click();
    await this.page.getByRole('option', { name: optionName }).click();
  }

  async selectTicket(comboboxName, optionName) {
    await this.page.getByRole('combobox', { name: comboboxName }).click();
    await this.page.getByRole('option', { name: optionName }).click();
  }

  async pickDueDate(dateButtonName, gridcellName) {
    await this.page.getByRole('button', { name: dateButtonName }).click();
    await this.page.getByRole('gridcell', { name: gridcellName }).click();
  }

  async clickSave(saveBtnName) {
    await this.page.getByRole('button', { name: saveBtnName, exact: true }).click();
  }

  getSuccessMessage(dialogSelector) {
    return this.page.locator(dialogSelector);
  }

  async clickOK(okButtonName) {
    await this.page.getByRole('button', { name: okButtonName }).click();
  }

  // For task editing and assignee updating
async openTaskRow(rowText, viewLabel) {
  await this.page.getByRole('row', { name: rowText }).getByLabel(viewLabel).click();
}

async clickEdit(editButton, idx) {
  await this.page.getByRole('button', { name: editButton }).nth(idx).click();
}

async changeAssignee(combobox, option) {
  await this.page.getByRole('combobox', { name: combobox }).click();
  await this.page.getByRole('option', { name: option }).click();
}

getSuccessAlert(alertRole) {
  return this.page.getByRole(alertRole);
}

}
