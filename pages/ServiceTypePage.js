export class ServiceTypePage {

  constructor(page) {
    this.page = page;
    this.addServiceTypeBtn = page.getByRole('button', { name: 'Service Type' });

    // Separate dialog locators for form and success
    this.formDialog = page.getByRole('dialog').filter({ hasText: 'Add New Service Type' });
    this.successDialog = page.getByRole('dialog').filter({ hasText: 'Service Type Created!' });

    // Form field locators scoped to form dialog
    this.serviceTypeInput = this.formDialog.getByRole('textbox').first();
    this.visibilityDropdown = this.formDialog.getByRole('combobox');
    this.notesTextarea = this.formDialog.getByRole('textbox').last();
  }

  // REMOVE DUPLICATE: Common helper for selecting dropdown option
  async selectOption(optionName) {
    await this.page.getByRole('option', { name: optionName }).click();
  }

  async goToServiceTypes() {
    await this.page.getByText('Service Types').click();
    await this.page.waitForLoadState('networkidle');
  }

  async clickAddServiceType() {
    await this.addServiceTypeBtn.waitFor({ state: 'visible' });
    await this.addServiceTypeBtn.click();
    await this.formDialog.waitFor({ state: 'visible' });
  }

  async fillServiceTypeForm(data) {
    await this.serviceTypeInput.fill(data.serviceType);
    await this.visibilityDropdown.click();
    await this.selectOption(data.visibility); // duplicate removed
    await this.notesTextarea.fill(data.notes);
  }

  async submitServiceType(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
    await this.successDialog.waitFor({ state: 'visible' });
  }

  successModal() {
    return this.successDialog;
  }

  async confirmSuccess(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
    await this.successDialog.waitFor({ state: 'hidden' });
  }
}
