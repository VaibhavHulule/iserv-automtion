import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { AppointmentsPage } from '../../pages/AppointmentsPage.js';
import appointmentsData from '../../test-data/QA/AppointmentData.json' assert { type: "json" };

test('TC_Create Appointment', async ({ page }) => {
  const login = new LoginPage(page);
  const appointments = new AppointmentsPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // Open Appointments menu
  await appointments.openAppointmentsMenu(
    appointmentsData.createAppointment.menuLabel,
    appointmentsData.createAppointment.menuText
  );

  // Create Appointment
  await appointments.clickCreateAppointment(appointmentsData.createAppointment.createAppointmentButton);

  // Fill Title
  await appointments.fillTitle(
    appointmentsData.createAppointment.titleTextbox,
    appointmentsData.createAppointment.appointmentTitle
  );

  // Fill Description
  await appointments.fillDescription(
    appointmentsData.createAppointment.descriptionEditor,
    appointmentsData.createAppointment.description
  );

  // Select Start Date & Time
  await appointments.selectStartDate(
  appointmentsData.createAppointment.startDateButton,
  appointmentsData.createAppointment.startDateGridcell,
  appointmentsData.createAppointment.startMinutesOption,
  appointmentsData.createAppointment.okButton
);


 await appointments.selectEndDate(
  appointmentsData.createAppointment.endDateButton,
  appointmentsData.createAppointment.endHoursOption,
  appointmentsData.createAppointment.endMinutesOption,
  appointmentsData.createAppointment.endPeriodOption,
  appointmentsData.createAppointment.okButton
);


  // Select Time Zone
  await appointments.selectTimeZone(
    appointmentsData.createAppointment.timeZoneCombobox,
    appointmentsData.createAppointment.timeZoneSearch,
    appointmentsData.createAppointment.timeZoneOption
  );

  // Select Ticket
  await appointments.selectTicket(
    appointmentsData.createAppointment.ticketCombobox,
    appointmentsData.createAppointment.ticketOption
  );

  // Select Service Report
  await appointments.selectServiceReport(
    appointmentsData.createAppointment.serviceReportCombobox,
    appointmentsData.createAppointment.serviceReportOption
  );

  // Select Location
  await appointments.selectLocation(
    appointmentsData.createAppointment.locationCombobox,
    appointmentsData.createAppointment.locationOption
  );

  // Select Assignee
  await appointments.selectAssignee(
    appointmentsData.createAppointment.assigneeCombobox,
    appointmentsData.createAppointment.assigneeOption
  );

  // Submit
  await appointments.submit(appointmentsData.createAppointment.submitButton);

  // Assert success
  await expect(
    appointments.getSuccessContainer(appointmentsData.createAppointment.successContainer)
  ).toContainText(appointmentsData.createAppointment.successMessage);

  // Confirm
  await appointments.confirmSuccess(appointmentsData.createAppointment.confirmButton);
});
