const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { ServiceHubPage } = require('../../pages/ServicehubPage');
const { DepartmentsPage } = require('../../pages/DepartmentPage');
const DepartmentData = require('../../test-data/QA/DepartmentData.json');

test('TC_7 Create Department via Service Hub', async ({ page }) => {
    const login = new LoginPage(page);
    const serviceHub = new ServiceHubPage(page);
    const department = new DepartmentsPage(page);
    const form = DepartmentData.DepartmentForm;

    // Require environment variables for login, don't fallback or hardcode
    const username = process.env.SEUSERNAME;
    const password = process.env.PASSWORD;
    if (!username || !password) {
        throw new Error('SEUSERNAME and PASSWORD environment variables must be set for login.');
    }

    await login.gotoLoginPage();
    await login.loginSE(username, password);
    await serviceHub.goToServiceHub();
    await department.gotoDepartments();
    await department.clickAddDepartment();

    await department.fillDepartmentForm({
        name: form.name,
        type: form.type,
        status: form.status,
        sla: form.sla,
        lead: form.lead,
        signature: form.signature
    });

    await department.proceedNext();
    await department.setAccess(form.access);
    await department.createDepartment(form.createButton);

    await department.waitForSuccess();
    await expect(department.getSuccessMessageLocator()).toContainText(form.successMessage);
    await department.closeSuccessPopup(form.okButton);
});
