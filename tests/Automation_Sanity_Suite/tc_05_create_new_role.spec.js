import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ServiceHubPage } from '../../pages/ServicehubPage';
import { RolePage } from '../../pages/RolePage';
import RoleData from '../../test-data/QA/RoleData.json';

test('TC_5 Create new Role via Service Hub', async ({ page }) => {
  const login = new LoginPage(page);
  const serviceHub = new ServiceHubPage(page);
  const role = new RolePage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);

  await serviceHub.goToServiceHub();
  await role.goToRoles();

  await role.clickCreateRole(RoleData.RoleForm.roleButton);

  await role.fillRoleForm({
    roleName: RoleData.RoleForm.roleName,
    entityOption: RoleData.RoleForm.entityOption,
    agentType: RoleData.RoleForm.agentType
  });

  await role.submitRole(RoleData.RoleForm.createButton);

  await expect(role.successModal()).toContainText(RoleData.RoleForm.successMessage);

  await role.confirmSuccessModal(RoleData.RoleForm.okButton);
});
