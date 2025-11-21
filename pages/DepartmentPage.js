exports.DepartmentsPage =
class DepartmentsPage {
    constructor(page) {
        this.page = page;

        // Main navigation
        this.serviceHubBtn = page.getByRole('button', { name: 'Service Hub' });
        this.departmentsMenu = page.locator('p', { hasText: 'Departments' }).first();
        this.addDepartmentBtn = page.getByRole('button', { name: 'Department' });

        // Department form fields
        this.nameTextbox = page.getByRole('textbox').first();
        this.typeDropdown = page.getByRole('combobox', { name: 'Public' });
        this.typeOption = (type) => page.getByRole('option', { name: type });

        this.statusDropdown = page.getByRole('combobox', { name: 'Active' }).first();
        this.statusOption = (status) =>
            page.getByRole('option', { name: status, exact: true });

        this.slaDropdown = page.getByRole('combobox', { name: 'Select SLA' });
        this.slaOption = (sla) => page.getByRole('option', { name: sla });

        this.leadDropdown = page.getByRole('combobox', { name: 'Select Lead' });
        this.leadOption = (lead) => page.getByRole('listbox').getByText(lead);

        this.signatureEditor = page.locator('.jodit-wysiwyg').first();

        // Form navigation buttons
        this.nextBtn = page.getByRole('button', { name: 'Next' });

        // Access selection
        this.selectAccessDropdown = page.getByRole('combobox', { name: 'Select Access' });
        this.accessOption = (access) => page.getByRole('option', { name: access });

        // Create department
        this.createDepartmentBtn = page.getByRole('button', { name: 'Create Department' });

        // Success popup
        this.successMessageContainer = page.locator('#swal2-html-container');
        this.okButton = page.getByRole('button', { name: 'OK' });

        // Agent addition - department members
        this.lastDepartmentActionsBtn = page
            .locator('.MuiDataGrid-row.MuiDataGrid-row--lastVisible > div:nth-child(9) > div > button')
            .first();

        this.newAgentsBtn = page.getByRole('button', { name: 'New Agents' });

        // Agent form fields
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

    // Navigate to Departments page
    async gotoDepartments() {
        await this.serviceHubBtn.click();
        await this.departmentsMenu.waitFor({ state: 'visible' });
        await this.departmentsMenu.click();
    }

    // Open add department form
    async clickAddDepartment() {
        await this.addDepartmentBtn.waitFor({ state: 'visible' });
        await this.addDepartmentBtn.click();
    }

    // Fill department form
    async fillDepartmentForm({ name, type, status, sla, lead, signature }) {
        await this.nameTextbox.fill(name);
        await this.typeDropdown.click();
        await this.typeOption(type).click();

        await this.statusDropdown.click();
        await this.statusOption(status).click();

        await this.slaDropdown.click();
        await this.slaOption(sla).click();

        await this.leadDropdown.click();
        await this.leadOption(lead).click();

        await this.signatureEditor.fill(signature);
    }

    // Move to next step
    async proceedNext() {
        await this.nextBtn.click();
    }

    // Select access level
    async setAccess(access) {
        await this.selectAccessDropdown.click();
        await this.accessOption(access).click();
    }

    // Click create department button (dynamic name)
    async createDepartment(createButtonName) {
        await this.page.getByRole('button', { name: createButtonName }).click();
    }

    // Wait for success popup
    async waitForSuccess() {
        await this.successMessageContainer.waitFor({ state: 'visible' });
    }

    // Get success message
    getSuccessMessageLocator() {
        return this.successMessageContainer;
    }

    // Close success popup
    async closeSuccessPopup(okButtonName) {
        await this.page.getByRole('button', { name: okButtonName }).click();
    }

    // Open details of the last department
    async openLastDepartment() {
        await this.lastDepartmentActionsBtn.waitFor({ state: 'visible' });
        await this.lastDepartmentActionsBtn.click();
    }

    // Add agent/team member inside department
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
