import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { AppointmentsPage } from '../../pages/AppointmentsPage.js';
import data from '../../test-data/QA/AppointmentData.json' assert { type: "json" };

test('Negative: create appointment with unavailable agent', async ({ page }) => {
  const login = new LoginPage(page);
  const appointments = new AppointmentsPage(page);
  const negative = data.negativeAppointment;

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // Open menu, click Add
  await appointments.openAppointmentsMenu(data.appointmentsMenu);
  await appointments.clickAddAppointment(data.addAppointmentButton);

  // Fill Title
  await appointments.fillTitle(data.titleInput, negative.title, negative.title);

  // Fill Description
  await appointments.fillDescription(data.descriptionEditor, negative.description, negative.description);

  // Select Start Date
  await appointments.selectStartDate(
    negative.startDateButton,
    negative.startDateGridcell,
    negative.startMinutesOption || negative.startHoursOption,
    negative.startOkButton
  );

  // Select End Date
  await appointments.selectEndDate(
    negative.endDateButton,
    negative.endHoursOption,
    negative.endMinutesOption,
    negative.endAmPmOption,
    negative.endOkButton
  );

  // Select Time Zone
  await appointments.selectTimeZone(
    negative.timeZoneCombo,
    negative.timeZoneFill,
    negative.timeZoneOption
  );

  // Select Ticket
  await appointments.selectTicket(
    negative.ticketDiv,
    negative.ticketOption
  );

  // Select Service Report
  await appointments.selectServiceReport(
    negative.serviceReportCombo,
    negative.serviceReportOption
  );

  // Select Customer Location
  await appointments.selectCustomerLocation(
    negative.customerLocationCombo,
    negative.customerLocationOption
  );

  // Select Assignee
  await appointments.selectAssignee(
    negative.assigneeCombo,
    negative.assigneeOption
  );

  // Submit the appointment
  await appointments.clickSubmit(negative.submitButton);

  // Assert unavailability error
  await expect(appointments.getErrorDialog(negative.errorDialogRole))
  .toContainText(negative.errorMessage);

});
