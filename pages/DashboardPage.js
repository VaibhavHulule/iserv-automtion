export class DashboardPage {
  constructor(page) {
    this.page = page;
  }

  // Opens the notifications menu (bell icon or menu inside a label)
  async openNotificationsMenu(menuLabel, menuButtonRole) {
    await this.page.getByLabel(menuLabel).getByRole(menuButtonRole).click();
  }

  // Switches to the "All" tab inside notifications panel
  async switchToAllTab(allTab) {
    await this.page.getByRole('tab', { name: allTab }).click();
  }

  // Closes the notifications popup/drawer
  async closeNotifications(closeButton) {
    await this.page.getByRole('button', { name: closeButton }).click();
  }

  // Navigates to "My Tickets" from Dashboard widgets
  async goToMyTickets(ticketsTab) {
    await this.page.getByText(ticketsTab, { exact: true }).click();
  }
}
