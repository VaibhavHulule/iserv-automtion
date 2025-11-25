import { expect, test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ServiceHubPage } from '../../pages/ServicehubPage';
import { AgentsPage } from '../../pages/AgentsPage';

test('TC_SE_04: View existing Agents in SE', async ({ page }) => {
  const login = new LoginPage(page);
  const serviceHub = new ServiceHubPage(page);
  const agents = new AgentsPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);
  await serviceHub.goToServiceHub();
  await agents.goToAgents();

// Assert that the agents grid becomes visible
  await expect(page.locator('.MuiDataGrid-root').first()).toBeVisible();
});
