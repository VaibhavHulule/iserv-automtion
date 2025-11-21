import {test, expect} from '@playwright/test';
import { LoginPage } from "./LoginPage";
export class AppointmentsPage {
  constructor(page) { this.page = page; }

  async openAppointmentsMenu(menuLabel, menuText) {
    await this.page.getByLabel(menuLabel).getByText(menuText).click();
  }

  async clickCreateAppointment(createAppointmentButton) {
  // Target only buttons with the label and not div[role=button]
  const createBtn = this.page.locator('button').filter({ hasText: createAppointmentButton });
  await createBtn.first().click();
}


  async fillTitle(titleTextbox, appointmentTitle) {
    const textbox = this.page.getByRole('textbox', { name: titleTextbox });
    await textbox.click();
    await textbox.fill(appointmentTitle);
  }

  async fillDescription(descriptionEditor, description) {
    await this.page.locator(descriptionEditor).click();
    await this.page.locator(descriptionEditor).fill(description);
  }

  async selectStartDate(startDateButton, startDateGridcell, startMinutesOption, okButton) {
  // Click the first visible "Choose date..." button (start date)
  await this.page.getByLabel(startDateButton).first().click();
  await this.page.getByRole('gridcell', { name: startDateGridcell }).click();
  await this.page.getByRole('option', { name: startMinutesOption, exact: true }).click();
  await this.page.getByRole('button', { name: okButton }).click();
}


async selectEndDate(endDateButton, endHoursOption, endMinutesOption, endPeriodOption, okButton) {
  // Click the second date picker (for End)
  await this.page.getByLabel(endDateButton).nth(1).click();

  // Target the visible listbox only
  const hourListbox = this.page.locator('[role=listbox]').first();
  await hourListbox.getByRole('option', { name: endHoursOption, exact: true }).click();

  const minuteListbox = this.page.locator('[role=listbox]').nth(1);
  await minuteListbox.getByRole('option', { name: endMinutesOption, exact: true }).click();

  const meridiemListbox = this.page.locator('[role=listbox]').nth(2);
  await meridiemListbox.getByRole('option', { name: endPeriodOption }).click();

  await this.page.getByRole('button', { name: okButton }).click();
}



  async selectTimeZone(timeZoneCombobox, timeZoneSearch, timeZoneOption) {
    await this.page.getByRole('combobox', { name: timeZoneCombobox }).click();
    await this.page.getByRole('combobox', { name: timeZoneCombobox }).fill(timeZoneSearch);
    await this.page.getByRole('option', { name: timeZoneOption }).click();
  }

  async selectTicket(ticketCombobox, ticketOption) {
    await this.page.getByRole('combobox', { name: ticketCombobox }).click();
    await this.page.getByRole('option', { name: ticketOption }).click();
  }

  async selectServiceReport(serviceReportCombobox, serviceReportOption) {
    await this.page.getByRole('combobox', { name: serviceReportCombobox }).click();
    await this.page.getByRole('option', { name: serviceReportOption }).click();
  }

  async selectLocation(locationCombobox, locationOption) {
    await this.page.getByRole('combobox', { name: locationCombobox }).click();
    await this.page.getByRole('option', { name: locationOption }).click();
  }

  async selectAssignee(assigneeCombobox, assigneeOption) {
    await this.page.getByRole('combobox', { name: assigneeCombobox }).click();
    await this.page.getByText(assigneeOption, { exact: true }).click();
  }

  async submit(submitButton) {
    await this.page.getByRole('button', { name: submitButton }).click();
  }

  getSuccessContainer(successContainer) {
    return this.page.locator(successContainer);
  }

  async confirmSuccess(confirmButton) {
    await this.page.getByRole('button', { name: confirmButton }).click();
  }

  async openAppointmentsMenu(menuLabel) {
    await this.page.getByLabel(menuLabel).click();
  }

  async switchToListView(listViewButton) {
    await this.page.getByRole('button', { name: listViewButton }).click();
  }

  async clickEditAppointment(editButton) {
    await this.page.getByRole('button', { name: editButton }).first().click();
  }

  async updateTitle(titleTextbox, updatedTitle) {
    const textbox = this.page.getByRole('textbox', { name: titleTextbox });
    await textbox.click();
    await textbox.fill(updatedTitle);
  }

  async updateStartDate(startDateButton, startMinutesOption, okButton) {
    await this.page.getByLabel(startDateButton).first().click();
    // Only target visible/active listbox
    const minuteListbox = this.page.locator('[role=listbox]').nth(1);
    await minuteListbox.getByRole('option', { name: startMinutesOption, exact: true }).click();
    await this.page.getByRole('button', { name: okButton }).click();
  }

  async updateEndDate(endDateButton, endHoursOption, okButton) {
    await this.page.getByLabel(endDateButton).nth(1).click();
    const hourListbox = this.page.locator('[role=listbox]').first();
    await hourListbox.getByRole('option', { name: endHoursOption, exact: true }).click();
    await this.page.getByRole('button', { name: okButton }).click();
  }

  async selectLocation(locationCombobox, locationOption) {
    await this.page.getByRole('combobox', { name: locationCombobox }).click();
    await this.page.getByRole('option', { name: locationOption }).click();
  }

  async clickUpdate(updateButton) {
    await this.page.getByRole('button', { name: updateButton }).click();
  }

  getSuccessContainer(successContainer) {
    return this.page.locator(successContainer);
  }

  async confirmSuccess(confirmButton) {
    await this.page.getByRole('button', { name: confirmButton }).click();
  }
}
