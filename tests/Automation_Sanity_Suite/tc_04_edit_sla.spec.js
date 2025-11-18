import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ServiceHubPage } from '../../pages/ServicehubPage';
import { SLAPage } from '../../pages/SLAPage';
import SLAData from '../../test-data/QA/SLAdata.json';

test('TC_4 SLA: Edit existing SLA via Service Hub (POM, data-driven, direct row click)', async ({ page }) => {
  const login = new LoginPage(page);
  const serviceHub = new ServiceHubPage(page);
  const sla = new SLAPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  await serviceHub.goToServiceHub();
  await serviceHub.goToSLAModule();

  // Ensure the grid is loaded
  await page.locator('.MuiDataGrid-row').first().waitFor({ state: 'visible' });

  // Directly click the edit button for SLA row matching the SLA name from your JSON data
  await sla.openSLAEditByName(SLAData.SLAForm.name);

  // Edit SLA fields using JSON data
  await sla.editSLA({
    status: SLAData.SLAEdit.editStatus,
    duration: SLAData.SLAEdit.editDuration
  });

  await sla.saveEditedSLA(SLAData.SLAEdit.updateButton);

  await expect(sla.successModal()).toContainText(SLAData.SLAEdit.updateSuccessMessage);

  await sla.confirmSuccessModal(SLAData.SLAEdit.okButton);
});
