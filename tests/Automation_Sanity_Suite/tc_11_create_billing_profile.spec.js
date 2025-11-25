import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ServiceHubPage } from '../../pages/ServicehubPage';
import { BillingProfilesPage } from '../../pages/BillingProfilesPage';
import BillingProfileData from '../../test-data/QA/BillingProfileData.json';

test('TC_11 Create billing profile', async ({ page }) => {
    const login = new LoginPage(page);
    const serviceHub = new ServiceHubPage(page);
    const billingProfiles = new BillingProfilesPage(page);
    const profile = BillingProfileData.NewBillingProfile;

    const username = process.env.SEUSERNAME;
    const password = process.env.PASSWORD;
    if (!username || !password) {
        throw new Error('SEUSERNAME and PASSWORD must be set in environment variables');
    }

    await login.gotoLoginPage();
    await login.loginSE(username, password);

    await serviceHub.goToServiceHub();
    await billingProfiles.gotoBillingProfiles();
    await billingProfiles.clickAddBillingProfile();

    await billingProfiles.fillBillingProfileForm(profile);
    await billingProfiles.saveBillingProfile(profile.saveButton);

    await billingProfiles.waitForBillingProfileCreated();
    await expect(billingProfiles.getSuccessMessageLocator()).toContainText(profile.successMessage);
    await billingProfiles.closeSuccessPopup(profile.okButton);
});
