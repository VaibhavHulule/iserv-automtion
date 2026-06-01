import { entity } from '../utils/entity/entity.js';

export class DashboardPage {
  constructor(page) {
    this.page=page;

    // Notification bell main menu (label and menu role are parametrized for robustness)
    this.notificationsLabelMenu=(label,role)=>page.getByLabel(label).getByRole(role);

    // Tabs in the notifications panel
    this.notificationsTab=(tabName)=>page.getByRole('tab',{name:tabName});

    // Close notifications drawer/popup
    this.closeNotificationsBtn=(buttonName)=>page.getByRole('button',{name:buttonName});

    // "My Tickets" link or widget
    this.myTicketsTab=(tabText)=>page.getByText(tabText,{exact:true});
  }

  async openNotificationsMenu(menuLabel,menuButtonRole) {
    await this.notificationsLabelMenu(menuLabel,menuButtonRole).click();
  }

  async switchToAllTab(allTabName) {
    await this.notificationsTab(allTabName).click();
  }

  async closeNotifications(closeButtonName) {
    await this.closeNotificationsBtn(closeButtonName).click();
  }

  async goToMyTickets(ticketsTabText = entity('ticket', 'myTicketsTab')) {
    await this.myTicketsTab(ticketsTabText).click();
  }
}
