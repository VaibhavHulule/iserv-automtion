import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProfilePage } from '../../pages/ProfilePage';  // <-- Correct import
import profileData from '../../test-data/QA/ProfileData.json'; // <-- Correct data import

test('Profile update success', async ({ page }) => {
  const login = new LoginPage(page);
  const profile = new ProfilePage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // Profile navigation & edit
  await profile.navigateToProfile(
    profileData.csMenu,
    profileData.profileMenu
  );
  await profile.editProfile(
    profileData.editProfileButton,
    profileData.phoneTextbox,
    profileData.phoneValue,
    profileData.submitButton
  );

  // Assert success
  await expect(profile.getSuccessAlert())
    .toContainText(profileData.successAlert);
});
