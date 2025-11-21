import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { AppointmentsPage } from '../../pages/AppointmentsPage.js';
import appointmentsData from '../../test-data/QA/AppointmentData.json' assert { type: "json" };

test('TC_Edit Appointment', async ({ page }) => {
  const login = new LoginPage(page);
  const appointments = new AppointmentsPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // Open Appointments menu
  await appointments.openAppointmentsMenu(appointmentsData.editAppointment.menuLabel);

  // Switch to List View
  await appointments.switchToListView(appointmentsData.editAppointment.listViewButton);

  // Edit first appointment
  await appointments.clickEditAppointment(appointmentsData.editAppointment.editButton);

  // Update Title
  await appointments.updateTitle(
    appointmentsData.editAppointment.titleTextbox,
    appointmentsData.editAppointment.updatedTitle
  );

  // Update Start Date/Minutes
  await appointments.updateStartDate(
    appointmentsData.editAppointment.startDateButton,
    appointmentsData.editAppointment.startMinutesOption,
    appointmentsData.editAppointment.startOkButton
  );

  // Update End Date/Hours
  await appointments.updateEndDate(
    appointmentsData.editAppointment.endDateButton,
    appointmentsData.editAppointment.endHoursOption,
    appointmentsData.editAppointment.endOkButton
  );

  // Change location
  await appointments.selectLocation(
    appointmentsData.editAppointment.locationCombobox,
    appointmentsData.editAppointment.locationOption
  );

  // Click Update
  await appointments.clickUpdate(appointmentsData.editAppointment.updateButton);

  // Assert success
  await expect(
    appointments.getSuccessContainer(appointmentsData.editAppointment.successContainer)
  ).toContainText(appointmentsData.editAppointment.successMessage);

  // Confirm modal
  await appointments.confirmSuccess(appointmentsData.editAppointment.confirmButton);
});
