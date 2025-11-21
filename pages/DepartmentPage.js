exports.DepartmentsPage =
class DepartmentsPage {
    constructor(page) {
        this.page = page;
        this.serviceHubBtn = page.getByRole('button', { name: 'Service Hub' });
        this.departmentsMenu = page.locator('p', { hasText: 'Departments' }).first();
        this.addDepartmentBtn = page.getByRole('button', { name: 'Department' });
        this.nameTextbox = page.getByRole('textbox').first();
        this.typeDropdown = page.getByRole('combobox', { name: 'Public' });
        this.typeOption = (type) => page.getByRole('option', { name: type });
        this.statusDropdown = page.getByRole('combobox', { name: 'Active' }).first();
        this.statusOption = (status) => page.getByRole('option', { name: status, exact: true });
        this.slaDropdown = page.getByRole('combobox', { name: 'Select SLA' });
        this.slaOption = (sla) => page.getByRole('option', { name: sla });
        this.leadDropdown = page.getByRole('combobox', { name: 'Select Lead' });
        this.leadOption = (lead) => page.getByRole('listbox').getByText(lead);
        this.signatureEditor = page.locator('.jodit-wysiwyg').first();
        this.nextBtn = page.getByRole('button', { name: 'Next' });
        this.selectAccessDropdown = page.getByRole('combobox', { name: 'Select Access' });
        this.accessOption = (access) => page.getByRole('option', { name: access });
        this.createDepartmentBtn = page.getByRole('button', { name: 'Create Department' });
        this.successMessageContainer = page.locator('#swal2-html-container');
        this.okButton = page.getByRole('button', { name: 'OK' });

        // --- Member/Agent addition locators ---
        this.lastDepartmentActionsBtn = page.locator('.MuiDataGrid-row.MuiDataGrid-row--lastVisible > div:nth-child(9) > div > button').first();
        this.newAgentsBtn = page.getByRole('button', { name: 'New Agents' });
        this.firstnameInput = page.locator('input[name="firstname"]');
        this.lastnameInput = page.locator('input[name="lastname"]');
        this.emailInput = page.locator('input[name="email"]');
        this.phoneInput = page.locator('input[name="phone"]');
        this.usernameInput = page.locator('input[name="username"]');
        this.internalNotesInput = page.locator('textarea[name="internalNotes"]');
        this.primaryRoleDropdown = page.getByRole('combobox', { name: 'Select primary role' });
        this.primaryRoleOption = (role) => page.getByRole('option', { name: role });
        this.permissionDropdown = page.getByRole('combobox', { name: 'Select permission' });
        this.permissionOption = (perm) => page.getByRole('option', { name: perm });
        this.primaryDepartmentDropdown = page.getByRole('combobox', { name: 'Select primary department' });
        this.primaryDepartmentOption = (dept) => page.getByRole('option', { name: dept });
        this.ticketAccessDropdown = page.getByRole('combobox', { name: 'Select ticket access' });
        this.ticketAccessOption = (access) => page.getByRole('option', { name: access });
        this.createAgentBtn = page.getByRole('button', { name: 'Create agent' });
    }

    async gotoDepartments() {
        await this.serviceHubBtn.click();
        await this.departmentsMenu.waitFor({ state: 'visible' });
        await this.departmentsMenu.click();
    }

    async clickAddDepartment() {
        await this.addDepartmentBtn.waitFor({ state: 'visible' });
        await this.addDepartmentBtn.click();
    }

    async fillDepartmentForm({ name, type, status, sla, lead, signature }) {
        await this.nameTextbox.click();
        await this.nameTextbox.fill(name);
        await this.typeDropdown.click();
        await this.typeOption(type).click();
        await this.statusDropdown.click();
        await this.statusOption(status).click();
        await this.slaDropdown.click();
        await this.slaOption(sla).click();
        await this.leadDropdown.click();
        await this.leadOption(lead).click();
        await this.signatureEditor.click();
        await this.signatureEditor.fill(signature);
    }

    async proceedNext() {
        await this.nextBtn.click();
    }

    async setAccess(access) {
        await this.selectAccessDropdown.click();
        await this.accessOption(access).click();
    }

    async createDepartment(createButtonName) {
        await this.page.getByRole('button', { name: createButtonName }).click();
    }

    async waitForSuccess() {
        await this.successMessageContainer.waitFor({ state: 'visible' });
    }

    getSuccessMessageLocator() {
        return this.successMessageContainer;
    }

    async closeSuccessPopup(okButtonName) {
        await this.page.getByRole('button', { name: okButtonName }).click();
    }

    // --- Agent/member addition process ---
    async openLastDepartment() {
        await this.lastDepartmentActionsBtn.waitFor({ state: 'visible' });
        await this.lastDepartmentActionsBtn.click();
    }

    async addAgent({
        firstname, lastname, email, phone, username, internalNotes,
        primaryRole, permission, primaryDepartment, ticketAccess
    }) {
        await this.nextBtn.click();
        await this.newAgentsBtn.click();
        await this.firstnameInput.fill(firstname);
        await this.lastnameInput.fill(lastname);
        await this.emailInput.fill(email);
        await this.phoneInput.fill(phone);
        await this.usernameInput.fill(username);
        await this.internalNotesInput.fill(internalNotes);
        await this.nextBtn.click();
        await this.primaryRoleDropdown.click();
        await this.primaryRoleOption(primaryRole).click();
        await this.permissionDropdown.click();
        await this.permissionOption(permission).click();
        await this.nextBtn.click();
        await this.primaryDepartmentDropdown.click();
        await this.primaryDepartmentOption(primaryDepartment).click();
        await this.ticketAccessDropdown.click();
        await this.ticketAccessOption(ticketAccess).click();
        await this.createAgentBtn.click();
    }
}
