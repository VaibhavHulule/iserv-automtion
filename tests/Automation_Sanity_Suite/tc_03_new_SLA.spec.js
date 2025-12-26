import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ServiceHubPage } from '../../pages/ServicehubPage';
import { SLAPage } from '../../pages/SLAPage';
import SLAData from '../../test-data/QA/SLAdata.json';

test('TC_3 SLA: Create new SLA via Service Hub ', async ({ page }) => {
  const login = new LoginPage(page);
  const serviceHub = new ServiceHubPage(page);
  const sla = new SLAPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await login.closeShepherdIfPresent();

  await serviceHub.goToServiceHub();
  await serviceHub.goToSLAModule();
  await login.closeShepherdIfPresent();
  await serviceHub.addNewSLA();

  //await sla.clickAddSLA();

  await sla.fillSLAForm({
    name: SLAData.SLAForm.name,
    status: SLAData.SLAForm.status,
    duration: SLAData.SLAForm.duration,
    schedule: SLAData.SLAForm.schedule,
    notes: SLAData.SLAForm.notes
  });

  await sla.clickCreateSLA(SLAData.SLAForm.createButton);

  await expect(sla.successModal()).toContainText(SLAData.SLAForm.successMessage);

  await sla.confirmSuccessModal(SLAData.SLAForm.okButton);
});
