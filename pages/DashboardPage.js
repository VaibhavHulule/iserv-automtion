export class DashboardPage {
  constructor(page) { this.page = page; }

  async openNotificationsMenu(menuLabel, menuButtonRole) {
    await this.page.getByLabel(menuLabel).getByRole(menuButtonRole).click();
  }

  async switchToAllTab(allTab) {
    await this.page.getByRole('tab', { name: allTab }).click();
  }

  async closeNotifications(closeButton) {
    await this.page.getByRole('button', { name: closeButton }).click();
  }

  async goToMyTickets(ticketsTab) {
    await this.page.getByText(ticketsTab, { exact: true }).click();
  }
}
