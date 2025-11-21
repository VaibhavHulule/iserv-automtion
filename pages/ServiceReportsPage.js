export class ServiceHubPage {
  constructor(page) {
    this.page = page;
  }

  // Navigate to Service Hub module
  async goToServiceHub() {
    await this.page.getByRole('button', { name: 'Service Hub' }).click();

    // Wait until Service Hub page heading is visible (ensures page has loaded)
    await this.page.getByRole('heading', { name: 'Service Hub' }).waitFor();
  }

  // Navigate to SLA module inside Service Hub
  async goToSLAModule() {
    // Click SLA tile/menu label (inside dashboard tiles)
    await this.page.getByLabel('Service Level Agreement(SLA)')
      .getByText('Service Level Agreement(SLA)')
      .click();

    // Click SLA button if it exists in the UI (sidebar or top menu)
    await this.page.getByRole('button', { name: 'SLA' }).click();

    // Ensure the SLA data grid is fully rendered before performing actions
    await this.page.locator('.MuiDataGrid-row').first().waitFor({ state: 'visible' });
  }

  // Getter to return SLA grid root element
  get slaGrid() {
    return this.page.locator('.SLA-data-grid-root'); // Update selector if grid root differs
  }
}
