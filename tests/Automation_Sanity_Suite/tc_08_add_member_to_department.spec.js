const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { ServiceHubPage } = require('../../pages/ServicehubPage');
const { DepartmentsPage } = require('../../pages/DepartmentPage');
const AgentData = require('../../test-data/QA/DepartmentData.json');

test('TC_8 Add members to department', async ({ page }) => {
    const login = new LoginPage(page);
    const serviceHub = new ServiceHubPage(page);
    const department = new DepartmentsPage(page);
    const agent = AgentData.AddAgent;

    // Only use environment variables for credentials—no hardcoded or fallback
    const username = process.env.SEUSERNAME;
    const password = process.env.PASSWORD;
    if (!username || !password) {
        throw new Error('SEUSERNAME and PASSWORD environment variables must be set for login.');
    }

    await login.gotoLoginPage();
    await login.loginSE(username, password);

    await serviceHub.goToServiceHub();
    await department.gotoDepartments();

    await department.openLastDepartment();

    await department.addAgent({
        firstname: agent.firstname,
        lastname: agent.lastname,
        email: agent.email,
        phone: agent.phone,
        username: agent.username,
        internalNotes: agent.internalNotes,
        primaryRole: agent.primaryRole,
        permission: agent.permission,
        primaryDepartment: agent.primaryDepartment,
        ticketAccess: agent.ticketAccess
    });

    await department.waitForSuccess();
    await expect(department.getSuccessMessageLocator()).toContainText(agent.successMessage);
    await department.closeSuccessPopup(agent.okButton);
});
