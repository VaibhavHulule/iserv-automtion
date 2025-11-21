export class ChecklistPage {
    constructor(page) {
        this.page = page;

        // Locators used across checklist creation
        this.addChecklistBtn = 'button:has-text("Checklist")';
        this.descriptionEditor = '.jodit-wysiwyg';
        this.serviceTypeCombobox = 'Select Service Type';
        this.equipmentCombobox = 'Select Equipment';

        // Form field locators
        this.titleInput = 'input[name="title"]';
        this.labelInput = 'input[name="label_0"]';
        this.hintInput = 'input[name="hint_0"]';

        // Buttons and dialogs
        this.createFormBtn = 'button:has-text("Create Form")';
        this.successDialog = '#swal2-html-container';
        this.okBtn = 'button:has-text("OK")';
    }

    // Navigate to Checklist module
    async gotoChecklists() {
        await this.page.getByRole('button', { name: 'Service Hub' }).click();
        await this.page.getByLabel('Checklists').getByText('Checklists').click();
    }

    // Click on "Checklist" button to start creating a new one
    async startAddChecklist() {
        await this.page.getByRole('button', { name: 'Checklist' }).click();
        await this.page.getByRole('textbox').waitFor({ state: 'visible', timeout: 5000 });
    }

    // Fill first page details (Checklist name, description, service type, equipment)
    async fillChecklistDetails({ checklistName, checklistDesc, serviceType, equipment }) {
        await this.page.getByRole('textbox').fill(checklistName);
        await this.page.locator(this.descriptionEditor).fill(checklistDesc);

        // Select Service Type
        await this.page.getByRole('combobox', { name: this.serviceTypeCombobox }).click();
        await this.page.getByRole('option', { name: serviceType }).click();

        // Select Equipment
        await this.page.getByRole('combobox', { name: this.equipmentCombobox }).click();
        await this.page.getByRole('option', { name: equipment }).click();

        // Move to next section
        await this.page.getByRole('button', { name: 'Next' }).click();
    }

    // Fill “Form Section” fields (title, label, hint)
    async fillFormSection({ sectionTitle, fieldLabel, fieldHint }) {
        await this.page.locator(this.titleInput).fill(sectionTitle);
        await this.page.locator(this.labelInput).fill(fieldLabel);
        await this.page.locator(this.hintInput).fill(fieldHint);
    }

    // Save the created checklist
    async saveForm() {
        await this.page.getByRole('button', { name: 'Create Form' }).click();
    }

    // Wait for success dialog (Checklist creation)
    async waitForChecklistCreated() {
        await this.page.locator(this.successDialog).waitFor({
            state: 'visible',
            timeout: 7000
        });
    }

    // Open checklist actions (Edit/View/Delete)
    async openChecklistActions(actionIndex = 1) {
        await this.page.getByRole('button', { name: 'Actions' }).nth(actionIndex).click();
    }

    // Click 'Next' inside form builder
    async clickNext() {
        await this.page.getByRole('button', { name: 'Next' }).click();
    }

    // Add a new field inside form builder
    async addField() {
        await this.page.getByRole('button', { name: 'Add Field' }).click();
    }

    // Select field type (textbox, radio, date, etc.)
    async selectFieldType(fieldIndex, fieldType) {
        await this.page.locator(`#mui-component-select-type_${fieldIndex}`).click();
        await this.page.getByRole('option', { name: fieldType }).click();
    }

    // Fill details for newly added field
    async fillNewField({ fieldIndex, label, hint }) {
        await this.page.locator(`input[name="label_${fieldIndex}"]`).fill(label);
        await this.page.locator(`input[name="hint_${fieldIndex}"]`).fill(hint);
    }

    // Update the existing form
    async updateForm() {
        await this.page.getByRole('button', { name: 'Update Form' }).click();
    }

    // Wait for success dialog (Form updated)
    async waitForFormUpdated() {
        await this.page.locator(this.successDialog).waitFor({
            state: 'visible',
            timeout: 7000
        });
    }
}
