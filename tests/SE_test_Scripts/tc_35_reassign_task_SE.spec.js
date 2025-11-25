import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { TasksPage } from '../../pages/TasksPage';
import taskData from '../../test-data/QA/TasksData.json';

test('TC_35 Update Task Assignee', async ({ page }) => {
  const login = new LoginPage(page);
  const tasks = new TasksPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);
  // Navigate to Tasks
  await tasks.openTasks(taskData.taskUpdate.tasksLabel);

  // Open the required task by row and view details
  await tasks.openTaskRow(taskData.taskUpdate.rowText, taskData.taskUpdate.viewTaskDetailsLabel);

  // Click the correct Edit button by index
  await tasks.clickEdit(taskData.taskUpdate.editButton, taskData.taskUpdate.editButtonIndex);

  // Change the assignee
  await tasks.changeAssignee(taskData.taskUpdate.assigneeCombobox, taskData.taskUpdate.assigneeOption);

  // Save
  await tasks.clickSave(taskData.taskUpdate.saveButton);

  // Assert the success alert
  await expect(tasks.getSuccessAlert(taskData.taskUpdate.alertRole))
    .toContainText(taskData.taskUpdate.successMessage);
});
