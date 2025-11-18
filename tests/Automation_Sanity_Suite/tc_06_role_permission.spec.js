import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ServiceHubPage } from '../../pages/ServicehubPage';
import RoleData from '../../test-data/QA/RoleData.json';

test('TC_6 Verify role permissions visibility by clicking role row', async ({ page }) => {
  const login = new LoginPage(page);
  const serviceHub = new ServiceHubPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
  await serviceHub.goToServiceHub();

  // Go to roles section
  await page.getByLabel('Roles').click();

  // Wait for the roles grid to load
  await page.locator('.MuiDataGrid-row').first().waitFor({ state: 'visible' });

  // Compound selector for unique identification, using latest row if multiple exist
  const row = page.locator(`.MuiDataGrid-row:has-text("${RoleData.RolePermission.roleName}"):has-text("${RoleData.RolePermission.agentType}")`).last();
  await expect(row).toBeVisible();

  // Simulate a click on the row itself (if this is how your UI opens permissions)
  await row.click();

  // Wait for Permissions dialog/modal heading
  const heading = page.getByRole('heading', { name: 'Permissions', exact: true });
  await expect(heading).toBeVisible();

  // Optionally click/focus the Permissions heading or check matrix content
  await heading.click();
  await expect(page.getByRole('separator')).toContainText('Permissions');
});
