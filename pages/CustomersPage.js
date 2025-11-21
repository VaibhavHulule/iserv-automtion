export class CustomersPage {
    constructor(page) {
        this.page = page;
        this.addCustomerBtn = 'button:has-text("Customer")';
        this.successDialog = '#swal2-html-container';
        this.okBtn = 'button:has-text("OK")';
    }

    async gotoCustomers() {
        await this.page.getByLabel('Customers').getByText('Customers').click();
        await this.page.getByText('Customers').nth(1).click();
    }

    async startAddCustomer() {
        await this.page.getByRole('button', { name: 'Customer' }).click();
        await this.page.locator('input[name="customer_name"]').waitFor({ state: 'visible', timeout: 7000 });
    }

    async startEditCustomer(index = 1) {
        await this.page.getByRole('button', { name: 'Actions' }).nth(index).click();
        await this.page.locator('input[name="customer_name"]').waitFor({ state: 'visible', timeout: 7000 });
    }

    async fillRequiredFields({ name, phone, website, country, street1, state, city, zip, status }) {
        if (name) await this.page.locator('input[name="customer_name"]').fill(name);
        if (phone) await this.page.locator('input[name="phone"]').fill(phone);
        if (website) await this.page.locator('input[name="website"]').fill(website);
        if (country) {
            await this.page.getByRole('combobox', { name: 'Select Country' }).click();
            await this.page.getByRole('option', { name: country, exact: true }).click();
        }
        if (street1) await this.page.locator('input[name="street1"]').fill(street1);
        if (state) {
            await this.page.getByRole('combobox', { name: 'Select State' }).click();
            await this.page.getByRole('option', { name: state }).click();
        }
        if (city) {
            await this.page.getByRole('combobox', { name: 'Select City' }).click();
            await this.page.getByRole('combobox', { name: 'Select City' }).fill(city);
            await this.page.getByRole('option', { name: city }).click();
        }
        if (zip) await this.page.locator('input[name="zip"]').fill(zip);
        if (status) {
            await this.page.getByRole('combobox', { name: 'Active' }).click();
            await this.page.getByRole('option', { name: status }).click();
        }
    }

    async completeStepper(stepButtons = 3, submitBtn = 'Add New Customer') {
        for (let i = 0; i < stepButtons; i++) {
            await this.page.getByRole('button', { name: 'Next' }).click();
        }
        await this.page.getByRole('button', { name: submitBtn }).click();
    }

    async completeEditStepper(stepButtons = 3, submitBtn = 'Update Customer') {
        for (let i = 0; i < stepButtons; i++) {
            await this.page.getByRole('button', { name: 'Next' }).click();
        }
        await this.page.getByRole('button', { name: submitBtn }).click();
    }

    async waitForCustomerCreated() {
        await this.page.locator(this.successDialog).waitFor({ state: 'visible', timeout: 10000 });
    }

    async waitForCustomerUpdated() {
        await this.page.locator(this.successDialog).waitFor({ state: 'visible', timeout: 10000 });
    }

   async nextToSitesSection() {
    await this.page.getByRole('button', { name: 'Next' }).click();
}

async addCustomerSite() {
    await this.page.getByRole('button', { name: 'Add Site' }).click();
    await this.page.locator('input[name="site_name"]').waitFor({ state: 'visible', timeout: 7000 });
}

async fillSiteFields({ site_name, country, street1, state, city, zip }) {
    await this.page.locator('input[name="site_name"]').fill(site_name);
    await this.page.getByRole('combobox', { name: 'Select Country' }).click();
    await this.page.getByRole('combobox', { name: 'Select Country' }).fill(country.slice(0, 4));
    await this.page.getByRole('option', { name: country, exact: true }).click();
    await this.page.locator('input[name="street1"]').fill(street1);
    await this.page.getByRole('combobox', { name: 'Select State' }).click();
    await this.page.getByRole('combobox', { name: 'Select State' }).fill(state.slice(0, 4));
    await this.page.getByRole('option', { name: state }).click();
    await this.page.getByRole('combobox', { name: 'Select City' }).click();
    await this.page.getByRole('combobox', { name: 'Select City' }).fill(city.slice(0, 3));
    await this.page.getByRole('option', { name: city, exact: true }).click();
    await this.page.locator('input[name="zip"]').fill(zip);
}

async saveSite() {
    await this.page.getByRole('button', { name: 'Save', exact: true }).click();
}

async assertSiteListed(site_name) {
    // Optionally return the dialog locator so you can assert in your test
    return this.page.getByRole('dialog');
}



}
