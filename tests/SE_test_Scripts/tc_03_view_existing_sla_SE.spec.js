import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ServiceHubPage } from '../../pages/ServicehubPage';
import { SLAPage } from '../../pages/SLAPage';
import SLAData from '../../test-data/QA/SLAdata.json';

test('TC_SE_03 SLA: View existing SLA as Service Engineer', async ({ page }) => {
  const login = new LoginPage(page);
  const serviceHub = new ServiceHubPage(page);
  const sla = new SLAPage(page);

  // Login as Service Engineer
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // Navigate to Service Hub and SLA module
  await serviceHub.goToServiceHub();
  await sla.goToSLAModule();

  // Search and verify SLA exists
  await sla.searchSLAByName(SLAData.SLAForm.name);
  const row = page.locator(`.MuiDataGrid-row:has-text("${SLAData.SLAForm.name}")`);
  await expect(row).toBeVisible();
});
