export class EquipmentPage {

    constructor(page) {
        this.page = page;
    }

    // Navigate to Equipment page and wait for grid
    async navigateToEquipment() {
        await this.page.getByLabel('Equipment').getByText('Equipment').click();
        await this.dataGrid.waitFor(); // Use getter instead of duplicate locator
    }

    // Search equipment by entering text
    async searchEquipment(searchTerm) {
        await this.searchBox.click();
        await this.searchBox.fill(searchTerm);
        await this.searchBox.press('Enter');
        await this.page.waitForTimeout(1000); // Allow grid to refresh
    }
 // Edit equipment
    async editEquipment(updatedName) {
        await this.page.getByRole('button', { name: 'Actions' }).nth(1).click();
        await this.page.locator('input[name="equipmentName"]').fill(updatedName);

        await this.page.getByRole('button', { name: 'Next' }).click();
  await this.page.getByRole('button', { name: 'Next' }).click();
  await this.page.getByRole('button', { name: 'Update Equipment' }).click();
    }
    // Delete equipment
    async deleteEquipment() {
        await this.page.getByRole('button', { name: 'Actions' }).nth(3).click();
        await this.page.getByRole('button', { name: 'Delete', exact: true }).click();  
    }
    // Clear search field
    async clearSearch() {
        await this.searchBox.click();
        await this.searchBox.press('ControlOrMeta+a');
        await this.searchBox.fill('');
    }

    // Change rows per page
    async setRowsPerPage(rows) {
        await this.rowsPerPageDropdown.click();
        await this.page.getByRole('option', { name: rows, exact: true }).click();
        await this.page.waitForTimeout(1000);
    }

    // Navigate to next page in the grid
    async goToNextPage() {
        await this.nextPageButton.click();
        await this.page.waitForTimeout(1000);
    }

    // Navigate to previous page
    async goToPreviousPage() {
        await this.previousPageButton.click();
        await this.page.waitForTimeout(1000);
    }

    // Click on the first column separator (for resizing validation)
    async clickColumnSeparator() {
        await this.columnSeparator.click();
    }

    // Return count of visible rows in the grid
    async getVisibleRowCount() {
        return await this.page.locator('.MuiDataGrid-row').count();
    }

    // ------------------ GETTERS (no duplicates above) ------------------

    get dataGrid() {
        return this.page.locator('.MuiDataGrid-root');
    }

    get searchBox() {
        return this.page.getByRole('textbox', { name: 'Search...' });
    }

    get rowsPerPageDropdown() {
        return this.page.getByRole('combobox', { name: 'Rows per page:' });
    }

    get nextPageButton() {
        return this.page.getByRole('button', { name: 'Go to next page' });
    }

    get previousPageButton() {
        return this.page.getByRole('button', { name: 'Go to previous page' });
    }

    get columnSeparator() {
        return this.page.locator('.MuiDataGrid-columnSeparator.MuiDataGrid-columnSeparator--resizable').first();
    }

}
