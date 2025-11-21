export class ChecklistPage {
    constructor(page) {
        this.page = page;
        this.addChecklistBtn = 'button:has-text("Checklist")';
        this.descriptionEditor = '.jodit-wysiwyg';
        this.serviceTypeCombobox = 'Select Service Type';
        this.equipmentCombobox = 'Select Equipment';
        this.titleInput = 'input[name="title"]';
        this.labelInput = 'input[name="label_0"]';
        this.hintInput = 'input[name="hint_0"]';
        this.createFormBtn = 'button:has-text("Create Form")';
        this.successDialog = '#swal2-html-container';
        this.okBtn = 'button:has-text("OK")';
    }

    async gotoChecklists() {
        await this.page.getByRole('button', { name: 'Service Hub' }).click();
        await this.page.getByLabel('Checklists').getByText('Checklists').click();
    }

    async startAddChecklist() {
        await this.page.getByRole('button', { name: 'Checklist' }).click();
        await this.page.getByRole('textbox').waitFor({ state: 'visible', timeout: 5000 });
    }

    async fillChecklistDetails({ checklistName, checklistDesc, serviceType, equipment }) {
        await this.page.getByRole('textbox').fill(checklistName);
        await this.page.locator(this.descriptionEditor).fill(checklistDesc);
        await this.page.getByRole('combobox', { name: this.serviceTypeCombobox }).click();
        await this.page.getByRole('option', { name: serviceType }).click();
        await this.page.getByRole('combobox', { name: this.equipmentCombobox }).click();
        await this.page.getByRole('option', { name: equipment }).click();
        await this.page.getByRole('button', { name: 'Next' }).click();
    }

    async fillFormSection({ sectionTitle, fieldLabel, fieldHint }) {
        await this.page.locator(this.titleInput).fill(sectionTitle);
        await this.page.locator(this.labelInput).fill(fieldLabel);
        await this.page.locator(this.hintInput).fill(fieldHint);
    }

    async saveForm() {
        await this.page.getByRole('button', { name: 'Create Form' }).click();
    }

    async waitForChecklistCreated() {
        // Just wait for the dialog to appear (no expect/assert here)
        await this.page.locator(this.successDialog).waitFor({ state: 'visible', timeout: 7000 });
    }

    async openChecklistActions(actionIndex = 1) {
    await this.page.getByRole('button', { name: 'Actions' }).nth(actionIndex).click();
}

async clickNext() {
    await this.page.getByRole('button', { name: 'Next' }).click();
}

async addField() {
    await this.page.getByRole('button', { name: 'Add Field' }).click();
}

async selectFieldType(fieldIndex, fieldType) {
    await this.page.locator(`#mui-component-select-type_${fieldIndex}`).click();
    await this.page.getByRole('option', { name: fieldType }).click();
}

async fillNewField({ fieldIndex, label, hint }) {
    await this.page.locator(`input[name="label_${fieldIndex}"]`).fill(label);
    await this.page.locator(`input[name="hint_${fieldIndex}"]`).fill(hint);
}

async updateForm() {
    await this.page.getByRole('button', { name: 'Update Form' }).click();
}

async waitForFormUpdated() {
    await this.page.locator(this.successDialog).waitFor({ state: 'visible', timeout: 7000 });
}

}
