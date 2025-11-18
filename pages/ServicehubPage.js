export class ServiceHubPage {
  constructor(page) {
    this.page = page;
  }

  async goToServiceHub() {
    await this.page.getByRole('button', { name: 'Service Hub' }).click();
    // After navigation, ensure unique element present (like a sidebar or parent heading)
    await this.page.getByRole('heading', { name: 'Service Hub' }).waitFor();
  }

  async goToSLAModule() {
    // Navigate to the SLA tile or menu item—update if another selector is needed
    await this.page.getByLabel('Service Level Agreement(SLA)').getByText('Service Level Agreement(SLA)').click();
    await this.page.getByRole('button', { name: 'SLA' }).click();
    // Wait for the **actual data grid or table** to appear before continuing
    await this.page.locator('.MuiDataGrid-row').first().waitFor({ state: 'visible' });
  }

  get slaGrid() {
    return this.page.locator('.SLA-data-grid-root'); // Adjust this if necessary
  }
}
