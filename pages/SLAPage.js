import { expect } from '@playwright/test';

export class SLAPage {
  constructor(page) {
    this.page = page;

    // --- Common Locators ---
    this.nameInput = page.locator('input[name="name"]');
    this.durationInput = page.getByRole('spinbutton');
    this.notesTextarea = page.locator('textarea[name="notes"]');
    this.statusDropdown = page.getByRole('combobox', { name: 'Active' });
    this.scheduleDropdown = page.getByRole('combobox', { name: 'Select Schedule' });
    this.successModalContainer = page.locator('#swal2-html-container');
    this.searchInput = page.getByPlaceholder('Search...');
  }

  // --- Common Helper ---
  async selectDropdown(dropdown, optionName) {
    await dropdown.click();
    await this.page.getByRole('option', { name: optionName }).click();
  }

  // --- Add SLA ---
  async clickAddSLA() {
    await this.page.getByRole('button', { name: 'SLA' }).click();
    await this.page.getByRole('heading', { name: 'Add New SLA' }).waitFor();
  }

  async fillSLAForm({ name, status, duration, schedule, notes }) {
    await this.nameInput.fill(name);
    await this.selectDropdown(this.statusDropdown, status);
    await this.durationInput.fill(duration.toString());
    await this.selectDropdown(this.scheduleDropdown, schedule);
    await this.notesTextarea.fill(notes);
  }

  async clickCreateSLA(buttonLabel) {
    await this.page.getByRole('button', { name: buttonLabel }).click();
  }

  successModal() {
    return this.successModalContainer;
  }

  async confirmSuccessModal(okButtonLabel) {
    await this.page.getByRole('button', { name: okButtonLabel }).click();
  }

  // --- Edit SLA ---
  async openSLAEditByName(name) {
    await this.page.locator('.MuiDataGrid-row').first().waitFor({ state: 'visible' });
    await this.page.locator('.MuiDrawer-root.MuiDrawer-modal').waitFor({ state: 'detached' });

    const row = this.page.locator(`.MuiDataGrid-row:has-text("${name}")`);
    await expect(row).toBeVisible();

    await row.locator('button').first().click();
  }

  async editSLA({ status, duration }) {
    await this.selectDropdown(this.statusDropdown, status);
    await this.durationInput.fill(duration.toString());
  }

  async saveEditedSLA(buttonLabel) {
    await this.page.getByRole('button', { name: buttonLabel }).click();
  }

  // --- Search SLA ---
  async searchSLAByName(name) {
    await this.searchInput.fill(name);
    await this.searchInput.press('Enter');

    await this.page.locator('.MuiDataGrid-row').first().waitFor({ state: 'visible' });
  }

//for SE 
async goToSLAModule() {
    // Click the SLA menu item visible to SE
    await this.page.getByText('Service Level Agreement(SLA)').click();

    // Wait for the SLA grid to load
    await this.page.locator('.MuiDataGrid-row').first().waitFor({ state: 'visible' });
}




}
