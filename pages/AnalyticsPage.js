export class AnalyticsPage {
  constructor(page) {
    this.page = page;
    this.analyticsMenu = page.getByLabel('Analytics');
    this.reportsMenu = page.getByLabel('Reports', { exact: true });
  }

  async openAnalytics() {
    await this.analyticsMenu.click();
  }

  async openReports() {
    await this.reportsMenu.click();
  }

  // Open Start or End date picker
  async openDatePicker(selectButtonName) {
    await this.page.getByRole('button', { name: selectButtonName }).click();
  }

  // Select date from first calendar
  async pickFirstDate(dateLabel, dateText) {
    await this.page.getByLabel(dateLabel).getByText(dateText, { exact: true }).click();
  }

  // Select date from second calendar (when two date pickers appear)
  async pickSecondDate(secondDateText, index = 1) {
    await this.page.getByText(secondDateText, { exact: true }).nth(index).click();
  }

  // Confirm date selection
  async confirmSelection(okButtonName) {
    await this.page.getByRole('button', { name: okButtonName }).click();
  }
}
