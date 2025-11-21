export class AnalyticsPage {
  constructor(page) { this.page = page; }

  async openAnalytics(analyticsButtonName) {
    await this.page.getByRole('button', { name: analyticsButtonName }).click();
  }

  async openDatePicker(selectButtonName) {
    await this.page.getByRole('button', { name: selectButtonName }).click();
  }

  async pickFirstDate(dateLabel, dateText) {
    await this.page.getByLabel(dateLabel).getByText(dateText).click();
  }
  
  async pickSecondDate(secondDateText, secondDateNth) {
    await this.page.getByText(secondDateText, { exact: true }).nth(secondDateNth).click();
  }

  async confirmSelection(okButtonName) {
    await this.page.getByRole('button', { name: okButtonName }).click();
  }
}
