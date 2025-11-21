export class ServiceHubPage {
  constructor(page) {
    this.page = page;
  }

  // Open the Service Hub section
  async goToServiceHub() {
    // Click the main Service Hub button
    await this.page.getByRole('button', { name: 'Service Hub' }).click();

    // Wait for Service Hub page to load by checking the page heading
    await this.page.getByRole('heading', { name: 'Service Hub' }).waitFor();
  }

  // Navigate to the SLA module inside Service Hub
  async goToSLAModule() {
    // Click the SLA tile (dashboard card)
    await this.page
      .getByLabel('Service Level Agreement(SLA)')
      .getByText('Service Level Agreement(SLA)')
      .click();

    // Click the SLA button (inside sidebar or header)
    await this.page.getByRole('button', { name: 'SLA' }).click();

    // Wait for the SLA grid rows to appear to ensure the module is fully loaded
    await this.page
      .locator('.MuiDataGrid-row')
      .first()
      .waitFor({ state: 'visible' });
  }

  // Expose the main SLA grid for validation or interaction
  get slaGrid() {
    return this.page.locator('.SLA-data-grid-root'); // Update selector if grid root changes
  }
}
