import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { SystemSettingsPage } from '../../pages/SystemSettingsPage.js';
import timezoneData from '../../test-data/QA/SystemsettingsData.json' assert { type: "json" };

test('TC_Update Timezone in System Settings', async ({ page }) => {
  const login = new LoginPage(page);
  const settings = new SystemSettingsPage(page);

  // 1. Login - assuming your LoginPage class methods use selectors/values from env vars or another data file
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // 2. User menu
  await settings.openUserMenu(timezoneData.timezoneUpdate.userMenuText);

  // 3. System Settings
  await settings.openSystemSettings(timezoneData.timezoneUpdate.systemSettingsText);

  // 4. Application Settings
  await settings.openApplicationSettings(timezoneData.timezoneUpdate.applicationSettingsLabel);

  // 5. Timezone dropdown
  await settings.openTimezoneDropdown(timezoneData.timezoneUpdate.comboboxName);

  // 6. Search and select timezone
  await settings.searchAndSelectTimezone(
    timezoneData.timezoneUpdate.comboboxName,
    timezoneData.timezoneUpdate.searchValue,
    timezoneData.timezoneUpdate.optionName
  );

  // 7. Save
  await settings.saveSettings(timezoneData.timezoneUpdate.saveButtonName);

  // 8. Assert success dialog
  await expect(settings.getSuccessMessage(timezoneData.timezoneUpdate.successDialogSelector))
    .toContainText(timezoneData.timezoneUpdate.successMessage);

  // 9. OK button
  await settings.clickOK(timezoneData.timezoneUpdate.okButtonName);
});
