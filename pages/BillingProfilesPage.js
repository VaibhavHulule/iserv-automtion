exports.BillingProfilesPage =
class BillingProfilesPage {

    constructor(page) {
        this.page = page;

        // Main menu locator for Billing Profiles
        this.billingProfilesMenu = "//p[normalize-space()='Billing Profiles']";

        // Button to add a new billing profile
        this.addBillingProfileBtn = "//button[contains(., 'Billing Profile')]";

        // Form field locators
        this.profileCodeInput = "//input[@placeholder='Please enter billing profile number']";
        this.profileNameInput = "//input[@placeholder='Please enter name for the billing profile']";

        // Description can be <input> or <textarea>
        this.descriptionInput = "//input[@placeholder='Please enter description...'] | //textarea[@placeholder='Please enter description...']";

        this.rateInput = "//input[@placeholder='Enter rate']";
        this.costInput = "//input[@placeholder='Enter cost']";

        // Unit selection dropdown + option generator
        this.unitDropdown = "//div[contains(@class, 'MuiSelect-select') and contains(., 'Hour')]";
        this.unitOption = (unit) => `//li[@role='option' and normalize-space()='${unit}']`;

        // Currency selection dropdown + option generator
        this.currencyDropdown = "//div[contains(@class, 'MuiSelect-select') and contains(., 'USD')]";
        this.currencyOption = (currency) => `//li[@role='option' and normalize-space()='${currency}']`;

        // Notes (input or textarea)
        this.notesInput = "//input[@placeholder='Optional notes...'] | //textarea[@placeholder='Optional notes...']";

        // Status selection dropdown + option generator
        this.statusDropdown = "//div[contains(@class, 'MuiSelect-select') and contains(., 'Active')]";
        this.statusOption = (status) => `//li[@role='option' and normalize-space()='${status}']`;

        // Navigation buttons
        this.nextBtn = "//button[normalize-space()='Next']";
        this.saveBtn = (name) => `//button[normalize-space()='${name}']`;

        // Success popup
        this.successMessageContainer = "#swal2-html-container";
        this.okButton = (name) => `//button[normalize-space()='${name}']`;
    }

    // Navigate to Billing Profiles module
    async gotoBillingProfiles() {
        await this.page.locator(this.billingProfilesMenu).click();
    }

    // Click the "Billing Profile" button to start
    async clickAddBillingProfile() {
        await this.page.locator(this.addBillingProfileBtn).click();
    }

    // Fill the entire Billing Profile form
    async fillBillingProfileForm({
        profileCode, name, description, rate, cost, unit, currency, notes, status
    }) {
        await this.page.locator(this.profileCodeInput).fill(profileCode);
        await this.page.locator(this.profileNameInput).fill(name);

        // --- Robust description handling (input or textarea) ---
        const descLoc = this.page.locator(this.descriptionInput);
        if (await descLoc.count() > 0) {
            await descLoc.first().fill(description);
        } else {
            // Fallback: any input/textarea containing "description"
            await this.page
                .locator("//input[contains(@placeholder, 'description')] | //textarea[contains(@placeholder, 'description')]")
                .first()
                .fill(description);
        }

        // Fill rate & cost
        await this.page.locator(this.rateInput).fill(rate);
        await this.page.locator(this.costInput).fill(cost);

        // Select Unit (Hour/Day/etc.)
        await this.page.locator(this.unitDropdown).click();
        await this.page.locator(this.unitOption(unit)).first().click();

        // Select Currency (USD/AED/etc.)
        await this.page.locator(this.currencyDropdown).click();
        await this.page.locator(this.currencyOption(currency)).first().click();

        // --- Robust notes handling (input or textarea) ---
        const notesLoc = this.page.locator(this.notesInput);
        if (await notesLoc.count() > 0) {
            await notesLoc.first().fill(notes);
        } else {
            // Fallback: any input/textarea containing "notes"
            await this.page
                .locator("//input[contains(@placeholder, 'notes')] | //textarea[contains(@placeholder, 'notes')]")
                .first()
                .fill(notes);
        }

        // Select Status
        await this.page.locator(this.statusDropdown).click();
        await this.page.locator(this.statusOption(status)).first().click();

        // Try removing invisible backdrop if blocking clicks
        try {
            await this.page.locator('.MuiBackdrop-root.MuiBackdrop-invisible').click();
        } catch {}

        // Click Next to proceed
        await this.page.locator(this.nextBtn).click();
    }

    // Save Billing Profile (Add or Update)
    async saveBillingProfile(saveButtonName) {
        await this.page.locator(this.saveBtn(saveButtonName)).click();
    }

    // Wait for success message
    async waitForBillingProfileCreated() {
        await this.page.locator(this.successMessageContainer).waitFor({ state: 'visible' });
    }

    // Return success dialog locator for assertions
    getSuccessMessageLocator() {
        return this.page.locator(this.successMessageContainer);
    }

    // Close success popup (OK button)
    async closeSuccessPopup(okButtonName) {
        await this.page.locator(this.okButton(okButtonName)).click();
    }

    // ===================== AGENT ASSIGNMENT SECTION =====================

    // Open a specific Billing Profile by its code
    async openBillingProfile(profileCode) {
        await this.page.getByRole('gridcell', { name: profileCode }).click();
    }

    // Go to assignment actions via next steps
    async gotoAssignmentActions() {
        await this.page.getByRole('button', { name: 'Actions' }).nth(1).click();
        await this.page.getByRole('button', { name: 'Next' }).click();
    }

    // Navigate to the "Agent" assignment tab
    async gotoAgentAssignmentTab() {
        await this.page.getByRole('button', { name: 'Agent' }).click();
    }

    // Assign profile to an agent
    async assignBillingProfileToAgent({ agentName, assignmentDay = "21", status = "Active" }) {
        // Select agent
        await this.page.getByRole('combobox', { name: 'Select Agent' }).click();
        await this.page.getByText(agentName).click();

        // Date picker logic
        await this.page.getByText('MM/DD/YYYY').click();
        await this.page.getByRole('button', { name: 'Choose date', exact: true }).click();
        await this.page.getByRole('gridcell', { name: assignmentDay }).click();

        // Status dropdown
        await this.page.getByRole('combobox', { name: status }).click();
        await this.page.getByRole('option', { name: status, exact: true }).click();

        // Add assignment
        await this.page.getByRole('button', { name: 'Add' }).click();
    }

    // Save assignment
    async saveAgentAssignment() {
        await this.page.getByRole('button', { name: 'Update' }).click();
    }

    // Confirm assignment success popup
    async confirmAgentAssignment(okButtonName) {
        await this.page.getByRole('button', { name: okButtonName }).click();
    }
};
