import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ServiceHubPage } from '../../pages/ServicehubPage';
import { ServiceTypePage } from '../../pages/ServiceTypePage';
import ServiceTypeData from '../../test-data/QA/ServiceTypeData.json';

test('TC_16 Create new Service Type via Service Hub', async ({ page }) => {

  const login = new LoginPage(page);
  const serviceHub = new ServiceHubPage(page);
  const serviceType = new ServiceTypePage(page);

  // Step 1: Navigate to Login Page
  await login.gotoLoginPage();

  // Step 2: Login using SE Credentials
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  // Step 3: Wait for login completion
  await page.waitForLoadState('networkidle');

  // Step 4: Navigate to Service Hub Dashboard
  await serviceHub.goToServiceHub();

  // Step 5: Enter Service Types module
  await serviceType.goToServiceTypes();

  // Step 6: Open Add Service Type dialog
  await serviceType.clickAddServiceType();

  // Step 7: Fill form from JSON file
  const form = ServiceTypeData.ServiceTypeForm;

  await serviceType.fillServiceTypeForm({
    serviceType: form.serviceType,
    visibility: form.visibility,
    notes: form.notes
  });

  // Step 8: Submit form
  await serviceType.submitServiceType(form.createButton);

  // Step 9: Validate success message
  await expect(serviceType.successModal())
    .toContainText('The Service Type has been successfully created.');

  // Step 10: Confirm popup
  await serviceType.confirmSuccess(form.okButton);
});
