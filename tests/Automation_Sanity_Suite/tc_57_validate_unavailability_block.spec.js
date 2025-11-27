import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { AppointmentsPage } from '../../pages/AppointmentsPage.js';
import data from '../../test-data/QA/AppointmentData.json' assert { type: "json" };

test('Create a new appointment - negative (agent not available)', async ({ page }) => {
  const login = new LoginPage(page);
  const appointments = new AppointmentsPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  const neg = data.negativeAppointment;

  // Open menu, click Add
  await appointments.openAppointmentsMenu(data.appointmentsMenu);
  await appointments.clickAddAppointment(data.addAppointmentButton);

  // Fill Title
  await appointments.fillTitle(
    data.titleInput,
    neg.title[0],      // "a"
    neg.title          // full title
  );

  // Fill Description
  await appointments.fillDescription(
    data.descriptionEditor,
    neg.description[0], // "d"
    neg.description
  );

  // Select Start Date
  await appointments.selectStartDate(
    neg.startDateButton,
    neg.startDateGridcell,
    neg.startMinutesOption,
    neg.startOkButton
  );

  // Select End Date
  await appointments.selectEndDate(
    neg.endDateButton,
    neg.endHoursOption,
    neg.endMinutesOption,
    neg.endPeriodOption,
    neg.endOkButton
  );

  // Select Time Zone
  await appointments.selectTimeZone(
    neg.timeZoneCombo,
    neg.timeZoneFill,
    neg.timeZoneOption
  );

  // Select Ticket
  await appointments.selectTicket(
    neg.ticketDiv,
    neg.ticketOption
  );

  // Select Service Report
  // await appointments.selectServiceReport(
  //   neg.serviceReportCombo,
  //   neg.serviceReportOption
  // );

  // Select Customer Location
  await appointments.selectCustomerLocation(
    neg.customerLocationCombo,
    neg.customerLocationOption
  );

  // Select Assignee
  await appointments.selectAssignee(
    neg.assigneeCombo,
    neg.assigneeOption
  );

  // Submit
  await appointments.clickSubmit(neg.submitButton);

  // Assert error dialog
  const errorDialog = appointments.getErrorDialog(neg.errorDialogRole);
  await expect(errorDialog).toContainText(neg.errorMessage);
});
