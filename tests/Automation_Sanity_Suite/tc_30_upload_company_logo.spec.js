import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { SystemSettingsPage } from '../../pages/SystemSettingsPage.js';
import brandingData from '../../test-data/QA/SystemsettingsData.json' assert { type: "json" };

test('TC_30 Upload company logo', async ({ page }) => {
  const login = new LoginPage(page);
  const settings = new SystemSettingsPage(page);

  // Step 1: Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // Step 2: Open user menu and system settings
  await settings.openUserMenu(brandingData.branding.userMenuText);
  await settings.openSystemSettings(brandingData.branding.systemSettingsText);

  // Step 3: Navigate to Logos tab under Branding
  await settings.openBrandingLogosTab(brandingData.branding.logosTab);

  // Step 4: Company logo upload steps
  await settings.clickChooseImage(brandingData.branding.chooseImageButton);
  await settings.setLogoFile(brandingData.branding.chooseImageButton, brandingData.branding.imageFilePath);
  await settings.clickUpload(brandingData.branding.uploadButton);

  // Step 5: Assert success dialog and confirm
  await expect(
    settings.getSuccessMessage(brandingData.branding.successDialogSelector)
  ).toContainText(brandingData.branding.successMessage);

  await settings.clickOK(brandingData.branding.okButtonName);
});
