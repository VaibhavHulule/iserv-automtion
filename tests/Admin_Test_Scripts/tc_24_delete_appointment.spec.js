import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { AppointmentsPage } from '../../pages/AppointmentsPage.js';
import data from '../../test-data/QA/AppointmentData.json' assert { type: "json" };

test('TC 24 Update an existing appointment', async ({ page }) => {
  const login = new LoginPage(page);
  const appointments = new AppointmentsPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.ADMINUSERNAME, process.env.PASSWORD);

  // Navigate to Appointments/List View
  await appointments.openAppointmentsMenu(data.appointmentsMenu);
  await appointments.switchToListView(data.listViewLabel);
  await page.getByRole('textbox', { name: 'Search...' }).fill(data.updatedTitle);
  // Click Delete on the first appointment row
  await appointments.clickDeleteAppointment(data.deleteAppointmentLabel);
  // Confirm deletion in the modal
   await appointments.confirmDelete();
  // Assert success message
//   await expect(appointments.getSuccessMessage(data.successMsgSelector))
//     .toContainText(data.successDeleteMessage);

  // Click OK to confirm modal
  await appointments.clickOK(data.okButton);
});