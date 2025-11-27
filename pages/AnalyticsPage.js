export class AnalyticsPage {
  constructor(page) {
    this.page = page;

    // ---------- MAIN NAV ----------
    this.menuByLabel = (label) => page.getByLabel(label, { exact: true });

    // ---------- BUTTONS ----------
    this.roleButton = (name) => page.getByRole('button', { name });

    // ---------- GENERAL LOCATORS ----------
    this.textByContent = (content, opts) => page.getByText(content, opts);
    this.labelByName = (label) => page.getByLabel(label);

    // Example: Define prebuilt menu locators if you like
    this.analyticsMenu = this.menuByLabel('Analytics');
    this.reportsMenu = this.menuByLabel('Reports');
  }

  async openAnalytics() {
    await this.analyticsMenu.click();
  }

  async openReports() {
    await this.reportsMenu.click();
  }

  async openDatePicker(selectButtonName) {
    await this.roleButton(selectButtonName).click();
  }

  async pickFirstDate(dateLabel, dateText) {
    await this.labelByName(dateLabel).getByText(dateText, { exact: true }).click();
  }

  async pickSecondDate(secondDateText, index = 1) {
    await this.textByContent(secondDateText, { exact: true }).nth(index).click();
  }

  async confirmSelection(okButtonName) {
    await this.roleButton(okButtonName).click();
  }
}
