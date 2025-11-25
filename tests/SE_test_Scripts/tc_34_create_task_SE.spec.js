import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { TasksPage } from '../../pages/TasksPage';
import taskData from '../../test-data/QA/TasksData.json';

test('TC_34 Create new task', async ({ page }) => {
  const login = new LoginPage(page);
  const tasks = new TasksPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // Navigation, add task, fill fields (all data-driven)
  await tasks.openTasks(taskData.task.label);
  await tasks.clickAddTask(taskData.task.addTaskButton);
  await tasks.fillTitle(taskData.task.titleFieldName, taskData.task.titleText);
  await tasks.fillDescription(taskData.task.descriptionSelector, taskData.task.descriptionText);
  await tasks.selectAssignee(taskData.task.assigneeCombobox, taskData.task.assigneeOption);
  await tasks.selectTicket(taskData.task.ticketCombobox, taskData.task.ticketOption);
  await tasks.pickDueDate(taskData.task.dateButton, taskData.task.gridcell);
  await tasks.clickSave(taskData.task.saveButton);

  // Assert
  await expect(tasks.getSuccessMessage(taskData.task.successDialogSelector))
    .toContainText(taskData.task.successMessage);

  await tasks.clickOK(taskData.task.okButtonName);
});
