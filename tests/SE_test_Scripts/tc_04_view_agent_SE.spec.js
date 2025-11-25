import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ServiceHubPage } from '../../pages/ServicehubPage';
import { AgentsPage } from '../../pages/AgentsPage';

test('TC_SE_04: View existing Agents in SE', async ({ page }) => {
  const login = new LoginPage(page);
  const serviceHub = new ServiceHubPage(page);
  const agents = new AgentsPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // Navigate to Service Hub
  await serviceHub.goToServiceHub();

  // Click Agents menu safely (unique side menu locator)
  await agents.goToAgents();

  // Wait for the grid to become visible
  await page.locator('.MuiDataGrid-root').first().waitFor({ state: 'visible' });

  // Test stops here; grid is visible, test will pass
});
