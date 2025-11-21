exports.BillingProfilesPage =
class BillingProfilesPage {

    constructor(page) {
        this.page = page;
        this.billingProfilesMenu = "//p[normalize-space()='Billing Profiles']";
        this.addBillingProfileBtn = "//button[contains(., 'Billing Profile')]";
        this.profileCodeInput = "//input[@placeholder='Please enter billing profile number']";
        this.profileNameInput = "//input[@placeholder='Please enter name for the billing profile']";
        this.descriptionInput = "//input[@placeholder='Please enter description...'] | //textarea[@placeholder='Please enter description...']";
        this.rateInput = "//input[@placeholder='Enter rate']";
        this.costInput = "//input[@placeholder='Enter cost']";
        this.unitDropdown = "//div[contains(@class, 'MuiSelect-select') and contains(., 'Hour')]";
        this.unitOption = (unit) => `//li[@role='option' and normalize-space()='${unit}']`;
        this.currencyDropdown = "//div[contains(@class, 'MuiSelect-select') and contains(., 'USD')]";
        this.currencyOption = (currency) => `//li[@role='option' and normalize-space()='${currency}']`;
        this.notesInput = "//input[@placeholder='Optional notes...'] | //textarea[@placeholder='Optional notes...']";
        this.statusDropdown = "//div[contains(@class, 'MuiSelect-select') and contains(., 'Active')]";
        this.statusOption = (status) => `//li[@role='option' and normalize-space()='${status}']`;
        this.nextBtn = "//button[normalize-space()='Next']";
        this.saveBtn = (name) => `//button[normalize-space()='${name}']`;
        this.successMessageContainer = "#swal2-html-container";
        this.okButton = (name) => `//button[normalize-space()='${name}']`;
    }

    async gotoBillingProfiles() {
        await this.page.locator(this.billingProfilesMenu).click();
    }

    async clickAddBillingProfile() {
        await this.page.locator(this.addBillingProfileBtn).click();
    }

    async fillBillingProfileForm({
        profileCode, name, description, rate, cost, unit, currency, notes, status
    }) {
        await this.page.locator(this.profileCodeInput).fill(profileCode);
        await this.page.locator(this.profileNameInput).fill(name);

        // Description (robust: input or textarea)
        const descLoc = this.page.locator(this.descriptionInput);
        if (await descLoc.count() > 0) {
            await descLoc.first().fill(description);
        } else {
            await this.page.locator("//input[contains(@placeholder, 'description')] | //textarea[contains(@placeholder, 'description')]").first().fill(description);
        }

        await this.page.locator(this.rateInput).fill(rate);
        await this.page.locator(this.costInput).fill(cost);
        await this.page.locator(this.unitDropdown).click();
        await this.page.locator(this.unitOption(unit)).first().click();
        await this.page.locator(this.currencyDropdown).click();
        await this.page.locator(this.currencyOption(currency)).first().click();

        // Notes (robust: input or textarea)
        const notesLoc = this.page.locator(this.notesInput);
        if (await notesLoc.count() > 0) {
            await notesLoc.first().fill(notes);
        } else {
            await this.page.locator("//input[contains(@placeholder, 'notes')] | //textarea[contains(@placeholder, 'notes')]").first().fill(notes);
        }

        await this.page.locator(this.statusDropdown).click();
        await this.page.locator(this.statusOption(status)).first().click();

        try { await this.page.locator('.MuiBackdrop-root.MuiBackdrop-invisible').click(); } catch {}
        await this.page.locator(this.nextBtn).click();
    }

    async saveBillingProfile(saveButtonName) {
        await this.page.locator(this.saveBtn(saveButtonName)).click();
    }

    async waitForBillingProfileCreated() {
        await this.page.locator(this.successMessageContainer).waitFor({ state: 'visible' });
    }

    getSuccessMessageLocator() {
        return this.page.locator(this.successMessageContainer);
    }

    async closeSuccessPopup(okButtonName) {
        await this.page.locator(this.okButton(okButtonName)).click();
    }

    // ===== AGENT ASSIGNMENT METHODS =====

    async openBillingProfile(profileCode) {
        await this.page.getByRole('gridcell', { name: profileCode }).click();
    }

    async gotoAssignmentActions() {
        await this.page.getByRole('button', { name: 'Actions' }).nth(1).click();
        await this.page.getByRole('button', { name: 'Next' }).click();
    }

    async gotoAgentAssignmentTab() {
        await this.page.getByRole('button', { name: 'Agent' }).click();
    }

    async assignBillingProfileToAgent({ agentName, assignmentDay = "21", status = "Active" }) {
        await this.page.getByRole('combobox', { name: 'Select Agent' }).click();
        await this.page.getByText(agentName).click();
        // Date selection:
        await this.page.getByText('MM/DD/YYYY').click();
        await this.page.getByRole('button', { name: 'Choose date', exact: true }).click();
        await this.page.getByRole('gridcell', { name: assignmentDay }).click();
      
        await this.page.getByRole('combobox', { name: status }).click();
        await this.page.getByRole('option', { name: status, exact: true }).click();
        await this.page.getByRole('button', { name: 'Add' }).click();
    }

    async saveAgentAssignment() {
        await this.page.getByRole('button', { name: 'Update' }).click();
    }

    async confirmAgentAssignment(okButtonName) {
        await this.page.getByRole('button', { name: okButtonName }).click();
    }
};
