import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { SchedulePage } from '../../pages/SchedulePage.js';
import scheduleData from '../../test-data/QA/scheduleData.json' assert { type: "json" };

test('TC_Create new schedule', async ({ page }) => {
  // 1. Login
  const login = new LoginPage(page);
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  const schedule = new SchedulePage(page);

  // 2. Open Schedules menu and submenu
  await schedule.openSchedulesMenu(scheduleData.scheduleCreate.menuText);
  await schedule.openSchedulesSubmenu(
    scheduleData.scheduleCreate.menuLabel,
    scheduleData.scheduleCreate.menuText
  );

  // 3. Click Add Schedule
  await schedule.clickAddSchedule(scheduleData.scheduleCreate.addButton);

  // 4. Enter title
  await schedule.enterTitle(scheduleData.scheduleCreate.title);

  // 5. Select Customer
  await schedule.selectCustomer(
    scheduleData.scheduleCreate.customerCombo,
    scheduleData.scheduleCreate.customer
  );

  // 6. Select User
  await schedule.selectUser(
    scheduleData.scheduleCreate.userCombo,
    scheduleData.scheduleCreate.user
  );

  // 7. Select Equipment
  await schedule.selectEquipment(
    scheduleData.scheduleCreate.equipmentCombo,
    scheduleData.scheduleCreate.equipment
  );

  // 8. Select Support Type
  await schedule.selectSupportType(
    scheduleData.scheduleCreate.supportCombo,
    scheduleData.scheduleCreate.supportType
  );

  // 9. Select Assignee
  await schedule.selectAssignee(
    scheduleData.scheduleCreate.assigneeCombo,
    scheduleData.scheduleCreate.assignee
  );

  // 10. Select Accountable
  await schedule.selectAccountable(
    scheduleData.scheduleCreate.accountableCombo,
    scheduleData.scheduleCreate.accountable
  );

  // 11. Select Service Type
  await schedule.selectServiceType(
    scheduleData.scheduleCreate.serviceTypeCombo,
    scheduleData.scheduleCreate.serviceType
  );

  // 12. Select SLA
  await schedule.selectSLA(
    scheduleData.scheduleCreate.slaCombo,
    scheduleData.scheduleCreate.sla
  );

  // 13. Set Recurrence
  await schedule.setRecurrence(
    scheduleData.scheduleCreate.recurrenceCombo,
    scheduleData.scheduleCreate.recurrenceOption
  );

  // 14. Open date picker and pick date
  await schedule.openDatePicker(scheduleData.scheduleCreate.dateButton);
  await schedule.pickDate(scheduleData.scheduleCreate.dateToPick);

  // 15. Submit
  await schedule.submit(scheduleData.scheduleCreate.submitButton);

  // 16. Assert success message
  await expect(
    schedule.getSuccessMessage(scheduleData.scheduleCreate.successSelector)
  ).toContainText(scheduleData.scheduleCreate.successMessage);

  // 17. Click OK
  await schedule.clickOK(scheduleData.scheduleCreate.okButton);
});
