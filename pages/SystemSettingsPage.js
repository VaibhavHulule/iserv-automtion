export class SystemSettingsPage {
  constructor(page) {
    this.page = page;
  }

  async openUserMenu(userMenuText) {
    await this.page.getByText(userMenuText).first().click();
  }

  async openSystemSettings(systemSettingsText) {
    await this.page.getByText(systemSettingsText).click();
  }

  async openApplicationSettings(applicationSettingsLabel) {
    await this.page.getByLabel(applicationSettingsLabel).getByText(applicationSettingsLabel).click();
  }

  async openTimezoneDropdown(comboboxName) {
    await this.page.getByRole('combobox', { name: comboboxName }).click();
  }

  async searchAndSelectTimezone(comboboxName, searchValue, optionName) {
    await this.page.getByRole('combobox', { name: comboboxName }).fill(searchValue);
    await this.page.getByRole('option', { name: optionName }).click();
  }

  async saveSettings(saveButtonName) {
    await this.page.getByRole('button', { name: saveButtonName }).click();
  }

  getSuccessMessage(successDialogSelector) {
    return this.page.locator(successDialogSelector);
  }

  async clickOK(okButtonName) {
    await this.page.getByRole('button', { name: okButtonName }).click();
  }

  // --- Logo upload ---
  async openBrandingLogosTab(logosTabName) {
    await this.page.getByRole('tab', { name: logosTabName }).click();
  }

  async clickChooseImage(chooseImageButtonName) {
    await this.page.getByRole('button', { name: chooseImageButtonName }).click();
  }

 async setLogoFile(imageFilePath) {
  await this.page.locator('input[type="file"]').setInputFiles(imageFilePath);
}


  async clickUpload(uploadButtonName) {
    await this.page.getByRole('button', { name: uploadButtonName }).click();
  }
}
