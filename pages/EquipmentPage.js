export class EquipmentPage {

    constructor(page) {
        this.page = page;
    }

    async navigateToEquipment() {
        await this.page.getByLabel('Equipment').getByText('Equipment').click();
        // Wait for the data grid to be visible instead of networkidle
        await this.page.locator('.MuiDataGrid-root').waitFor();
    }

    async searchEquipment(searchTerm) {
        const searchBox = this.page.getByRole('textbox', { name: 'Search...' });
        await searchBox.click();
        await searchBox.fill(searchTerm);
        await searchBox.press('Enter');
        // Wait for grid to update
        await this.page.waitForTimeout(1000);
    }

    async clearSearch() {
        const searchBox = this.page.getByRole('textbox', { name: 'Search...' });
        await searchBox.click();
        await searchBox.press('ControlOrMeta+a');
        await searchBox.fill('');
    }

    async setRowsPerPage(rows) {
        await this.page.getByRole('combobox', { name: 'Rows per page:' }).click();
        await this.page.getByRole('option', { name: rows, exact: true }).click();
        await this.page.waitForTimeout(1000);
    }

    async goToNextPage() {
        await this.page.getByRole('button', { name: 'Go to next page' }).click();
        await this.page.waitForTimeout(1000);
    }

    async goToPreviousPage() {
        await this.page.getByRole('button', { name: 'Go to previous page' }).click();
        await this.page.waitForTimeout(1000);
    }

    async clickColumnSeparator() {
        await this.page.locator('.MuiDataGrid-columnSeparator.MuiDataGrid-columnSeparator--resizable').first().click();
    }

    async getVisibleRowCount() {
        return await this.page.locator('.MuiDataGrid-row').count();
    }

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
