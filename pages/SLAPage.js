import { expect } from '@playwright/test';

export class SLAPage {
  constructor(page) {
    this.page = page;
  }

  async clickAddSLA() {
    await this.page.getByRole('button', { name: 'SLA' }).click();
    await this.page.getByRole('heading', { name: 'Add New SLA' }).waitFor();
  }

  async fillSLAForm({ name, status, duration, schedule, notes }) {
    await this.page.locator('input[name="name"]').fill(name);
    await this.page.getByRole('combobox', { name: 'Active' }).click();
    await this.page.getByRole('option', { name: status }).click();
    await this.page.getByRole('spinbutton').fill(duration.toString());
    await this.page.getByRole('combobox', { name: 'Select Schedule' }).click();
    await this.page.getByRole('option', { name: schedule }).click();
    await this.page.locator('textarea[name="notes"]').fill(notes);
  }

  async clickCreateSLA(createButtonLabel) {
    await this.page.getByRole('button', { name: createButtonLabel }).click();
  }

  successModal() {
    return this.page.locator('#swal2-html-container');
  }

  async confirmSuccessModal(okButtonLabel) {
    await this.page.getByRole('button', { name: okButtonLabel }).click();
  }

  async openFirstSLAForEdit() {
    await this.page.locator('.MuiDataGrid-row button').first().click();
  }

  async openSLAEditByName(name) {
    // Wait for grid to load
    await this.page.locator('.MuiDataGrid-row').first().waitFor({ state: 'visible' });
    // Wait for any open drawer/modal to close
    await this.page.locator('.MuiDrawer-root.MuiDrawer-modal').waitFor({ state: 'detached' });
    // Find the SLA row by name
    const row = this.page.locator(`.MuiDataGrid-row:has-text("${name}")`);
    await expect(row).toBeVisible();
    // Click the first action button (edit icon)
    await row.locator('button').first().click();
  }

  async editSLA({ status, duration }) {
    await this.page.getByRole('combobox', { name: 'Active' }).click();
    await this.page.getByRole('option', { name: status }).click();
    await this.page.getByRole('spinbutton').fill(duration.toString());
  }

  async saveEditedSLA(updateButtonLabel) {
    await this.page.getByRole('button', { name: updateButtonLabel }).click();
  }

  async searchSLAByName(name) {
    await this.page.getByPlaceholder('Search...').fill(name);
    await this.page.getByPlaceholder('Search...').press('Enter');
    await this.page.locator('.MuiDataGrid-row').first().waitFor({ state: 'visible' });
  }
}
