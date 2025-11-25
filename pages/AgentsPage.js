exports.AgentsPage =
class AgentsPage {

    constructor(page) {
        this.page = page;

        // Menu
        this.agentsMenu = page.getByText('Agents', { exact: true });
        
        // Basic Info fields
        this.firstnameInput = page.locator('input[name="firstname"]');
        this.lastnameInput = page.locator('input[name="lastname"]');
        this.emailInput = page.locator('input[name="email"]');
        this.phoneInput = page.locator('input[name="phone"]');
        this.usernameInput = page.locator('input[name="username"]');
        this.internalNotesInput = page.locator('textarea[name="internalNotes"]');

        this.nextBtn = page.getByRole('button', { name: 'Next' });

        // Dropdowns for role, permission, department, ticket access
        this.primaryRoleDropdown = page.getByRole('combobox', { name: 'Select primary role' });
        this.primaryRoleOption = (role) => page.getByRole('option', { name: role });

        this.permissionDropdown = page.getByRole('combobox', { name: 'Select permission' });
        this.permissionOption = (perm) => page.getByRole('option', { name: perm });

        this.primaryDepartmentDropdown = page.getByRole('combobox', { name: 'Select primary department' });
        this.primaryDepartmentOption = (dept) => page.getByRole('option', { name: dept });

        this.ticketAccessDropdown = page.getByRole('combobox', { name: 'Select ticket access' });
        this.ticketAccessOption = (access) => page.getByRole('option', { name: access });

        // Submit button
        this.createAgentBtn = page.getByRole('button', { name: 'Create agent' });

        // Success popup
        this.successMessageContainer = page.locator('#swal2-html-container');
        this.okButton = page.getByRole('button', { name: 'OK' });

        this.agentsMenuEntry = page.locator('.MuiBox-root.css-8atqhb > div > div').first();
    }

    // Navigate to Agents menu
    async goToAgents() {
        // await this.agentsMenu.waitFor({ state: 'visible' });
        // await this.agentsMenu.click();
        // await this.page.getByText('Name', { exact: true }).waitFor();
    }

    // Fill agent creation form
    async addAgent(agent) {

        // Step 1 — Fill Basic Details
        await this.firstnameInput.fill(agent.firstname);
        await this.lastnameInput.fill(agent.lastname);
        await this.emailInput.fill(agent.email);
        await this.phoneInput.fill(agent.phone);
        await this.usernameInput.fill(agent.username);
        await this.internalNotesInput.fill(agent.internalNotes);

        // Step 2 — Primary Role
        await this.nextBtn.click();
        await this.primaryRoleDropdown.click();
        await this.primaryRoleOption(agent.primaryRole).click();

        // Step 3 — Permissions
        await this.permissionDropdown.click();
        await this.permissionOption(agent.permission).click();

        // Step 4 — Department
        await this.nextBtn.click();
        await this.primaryDepartmentDropdown.click();
        await this.primaryDepartmentOption(agent.primaryDepartment).click();

        // Step 5 — Ticket Access
        await this.ticketAccessDropdown.click();
        await this.ticketAccessOption(agent.ticketAccess).click();

        // Step 6 — Final Submit
        await this.nextBtn.click();
        await this.createAgentBtn.click();
    }

    // Wait until success popup appears
    async waitForSuccess() {
        await this.successMessageContainer.waitFor({ state: 'visible' });
    }

    // Return success message locator
    getSuccessMessageLocator() {
        return this.successMessageContainer;
    }

    // Close success popup
    async closeSuccessPopup(okButtonName) {
        await this.page.getByRole('button', { name: okButtonName }).click();
    }

     async openAgentsMenu() {
        await this.agentsMenuEntry.click();
    }

    async expectAgentsGridVisible() {
        await expect(this.page.locator('.MuiDataGrid-root').first()).toBeVisible();
    }
}
