export class SystemSettingsPage {
  constructor(page) {
    this.page = page;
  }

  // ---------------------- NAVIGATION ----------------------
  async openUserMenu(menuText) {
    await this.page.getByText(menuText).first().click();
  }

  async openSystemSettings(settingsText) {
    await this.page.getByText(settingsText).click();
  }

  async openApplicationSettings(labelText) {
    await this.page.getByLabel(labelText, { exact: true }).click();
  }

  // ---------------------- TIMEZONE SETTINGS ----------------------
  async openTimezoneDropdown(comboboxName) {
    await this.page.getByRole('combobox', { name: comboboxName }).click();
  }

  async searchAndSelectTimezone(comboboxName, searchText, optionName) {
    const dropdown = this.page.getByRole('combobox', { name: comboboxName });
    await dropdown.click();
    await dropdown.fill(searchText);
    await this.page.getByRole('option', { name: optionName }).click();
  }

  async saveSettings(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }

  getSuccessMessage(selector) {
    return this.page.locator(selector);
  }

  async clickOK(okButtonName) {
    await this.page.getByRole('button', { name: okButtonName }).click();
  }

  // ---------------------- BRANDING LOGO UPLOAD ----------------------
  async openBrandingLogosTab(tabName) {
    await this.page.getByRole('tab', { name: tabName }).click();
  }

  async clickChooseImage(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }

  async setLogoFile(imagePath) {
    await this.page.locator('input[type="file"]').setInputFiles(imagePath);
  }

  async clickUpload(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }
}
