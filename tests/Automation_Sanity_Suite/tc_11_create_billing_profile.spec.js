const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { ServiceHubPage } = require('../../pages/ServicehubPage');
const { BillingProfilesPage } = require('../../pages/BillingProfilesPage');
const BillingProfileData = require('../../test-data/QA/BillingProfileData.json');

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
