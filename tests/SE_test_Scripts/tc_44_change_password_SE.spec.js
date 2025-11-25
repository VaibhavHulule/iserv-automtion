import { test, expect } from '@playwright/test';
import { ProfilePage } from '../../pages/ProfilePage';
import profileData from '../../test-data/QA/ProfileData.json' assert { type: "json" };

test('Change password and check alert', async ({ page }) => {
  const data = profileData; // Direct property access (not array, not nested)
  const profile = new ProfilePage(page);

  await page.goto('https://iservna.ithena.io:3005/login');
  await page.getByText('Login Here').click();
  await page.getByRole('textbox', { name: 'Email / Username' }).fill(data.loginUsername);
  await page.getByRole('textbox', { name: 'Password' }).fill(data.loginPassword);
  await page.getByRole('button', { name: 'Login' }).click();

  // Navigate to Profile and enter edit mode
  await profile.navigateToProfile(data.snMenu, data.profileMenu, data.editProfileButton);

  // Perform password change
  await profile.changePasswordFlow(
    data.changePasswordButton,
    data.currentPasswordTextbox,
    data.loginPassword,
    data.newPasswordTextbox,
    data.newPasswordValue,
    data.confirmPasswordTextbox,
    data.newPasswordValue,
    data.updatePasswordButton
  );

  await expect(profile.getPasswordSuccessAlert()).toHaveText(data.passwordSuccessAlert);

});
