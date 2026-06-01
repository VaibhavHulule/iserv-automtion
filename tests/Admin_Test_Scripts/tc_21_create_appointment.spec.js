import { test, expect } from '@playwright/test';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { AppointmentsPage } from '../../pages/AppointmentsPage.js';
import { ServiceReportsPage } from '../../pages/ServiceReportsPage.js';
import data from '../../test-data/QA/AppointmentData.json' assert { type: "json" };
import serviceReportsDataRaw from '../../test-data/QA/ServiceReportData.json';
const serviceReportsData = resolveTestData(serviceReportsDataRaw);


test('TC 21 Create a new appointment', async ({ page }) => {
  const login = new LoginPage(page);
  const appointments = new AppointmentsPage(page);
  const sr = new ServiceReportsPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);

  // Open menu, click Add
  await appointments.openAppointmentsMenu(data.appointmentsMenu);
  await appointments.clickAddAppointment(data.addAppointmentButton);

  // Fill Title
  await appointments.fillTitle(data.titleInput, data.titleFirst, data.titleFinal);

  // Fill Description
  await appointments.fillDescription(data.descriptionEditor, data.descriptionFirst, data.descriptionFinal);

  // Select Start Date
  await appointments.selectStartDate(
    data.startDateButton,
    data.startDateGridcell,
    data.startMinutesOption,
    data.startOkButton
  );

  // Select End Date
  await appointments.selectEndDate(
    data.endDateButton,
    data.endHoursOption,
    data.endMinutesOption,
    data.endPeriodOption,
    data.endOkButton
  );

  // Select Time Zone
  await appointments.selectTimeZone(data.timeZoneCombo, data.timeZoneFill, data.timeZoneOption);

  // Select Ticket
  await sr.selectTicket(
    serviceReportsData.createTimeMaterialServiceReport.ticketCombobox,
    serviceReportsData.createTimeMaterialServiceReport.ticketOption
  );

  // Select Service Report
  // await appointments.selectServiceReport(data.serviceReportDiv, data.serviceReportOption);

  // Select Customer Location
  await appointments.selectCustomerLocation(data.customerLocationCombo, data.customerLocationOption);

  // Select Assignee
  await appointments.selectAssignee(data.assigneeDiv, data.assigneeOption);

  // Submit
  await appointments.clickSubmit(data.submitButton);

  // Assert Success
  await expect(appointments.getSuccessMessage(data.successMsgSelector)).toContainText(data.successMessage);

  // Confirm
  await appointments.clickOK(data.okButton);
});
