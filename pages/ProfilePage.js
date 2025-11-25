export class ProfilePage {
  constructor(page) {
    this.page = page;
  }

  // Navigates to Profile via menu
  async navigateToProfile(csMenuLabel, profileMenuLabel) {
    await this.page.getByText(csMenuLabel).first().click();
    await this.page.getByText(profileMenuLabel).click();
  }

  // Edits profile and submits changes
  async editProfile(editProfileButtonLabel, phoneTextboxLabel, phoneValue, submitButtonLabel) {
    await this.page.getByRole('button', { name: editProfileButtonLabel, exact: true }).click();
    await this.page.getByRole('textbox', { name: phoneTextboxLabel }).fill(phoneValue);
    await this.page.getByRole('button', { name: submitButtonLabel }).click();
  }

  // Locator for the success alert
  getSuccessAlert() {
    return this.page.getByRole('alert');
  }
}
