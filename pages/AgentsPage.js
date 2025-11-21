exports.AgentsPage =
class AgentsPage {

    // POM for admin
    constructor(page) {
        this.page = page;
        this.agentsMenu = page.getByRole('button', { name: 'Agent' });
        // Remove addAgentBtn unless there's a real button labeled "Add Agent" in the UI.
        this.firstnameInput = page.locator('input[name="firstname"]');
        this.lastnameInput = page.locator('input[name="lastname"]');
        this.emailInput = page.locator('input[name="email"]');
        this.phoneInput = page.locator('input[name="phone"]');
        this.usernameInput = page.locator('input[name="username"]');
        this.internalNotesInput = page.locator('textarea[name="internalNotes"]');
        this.nextBtn = page.getByRole('button', { name: 'Next' });
        this.primaryRoleDropdown = page.getByRole('combobox', { name: 'Select primary role' });
        this.primaryRoleOption = (role) => page.getByRole('option', { name: role });
        this.permissionDropdown = page.getByRole('combobox', { name: 'Select permission' });
        this.permissionOption = (perm) => page.getByRole('option', { name: perm });
        this.primaryDepartmentDropdown = page.getByRole('combobox', { name: 'Select primary department' });
        this.primaryDepartmentOption = (dept) => page.getByRole('option', { name: dept });
        this.ticketAccessDropdown = page.getByRole('combobox', { name: 'Select ticket access' });
        this.ticketAccessOption = (access) => page.getByRole('option', { name: access });
        this.createAgentBtn = page.getByRole('button', { name: 'Create agent' });
        this.successMessageContainer = page.locator('#swal2-html-container');
        this.okButton = page.getByRole('button', { name: 'OK' });
    }

    async goToAgents() {
        await this.agentsMenu.click();
        // Wait for the grid or unique element to load ("Name" header present in grid)
        await this.page.getByText('Name', { exact: true }).waitFor();
    }

    async addAgent(agent) {
        // If there is an explicit button to open the "Add New Agent" form, click it here.
        // Example:
        // await this.page.getByRole('button', { name: 'Add Agent' }).click();

        // Otherwise, immediately fill the form fields:
        await this.firstnameInput.fill(agent.firstname);
        await this.lastnameInput.fill(agent.lastname);
        await this.emailInput.fill(agent.email);
        await this.phoneInput.fill(agent.phone);
        await this.usernameInput.fill(agent.username);
        await this.internalNotesInput.fill(agent.internalNotes);

        await this.nextBtn.click();
        await this.primaryRoleDropdown.click();
        await this.primaryRoleOption(agent.primaryRole).click();

        await this.permissionDropdown.click();
        await this.permissionOption(agent.permission).click();

        await this.nextBtn.click();
        await this.primaryDepartmentDropdown.click();
        await this.primaryDepartmentOption(agent.primaryDepartment).click();

        await this.ticketAccessDropdown.click();
        await this.ticketAccessOption(agent.ticketAccess).click();

        await this.nextBtn.click();
        await this.createAgentBtn.click();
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
}
