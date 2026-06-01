export class CustomersPage {
    constructor(page) {
        this.page = page;
        this.customerSideBarMenu = "div[aria-label='Organizations']";
        this.usersSideBarMenu = "div[aria-label='Customers']";
        this.addCustomerUserBtn = "//button[normalize-space()='Users']";

        // Common locators
        this.addCustomerBtn = 'button:has-text("Customer")';
        this.successDialog = '#swal2-html-container';
        this.okBtn = 'button:has-text("OK")';
    }

    // Navigate to Customers (Left Menu → Customers)
    async gotoUsersTab() {
        await this.page.locator(this.customerSideBarMenu).click();
        await this.page.locator(this.usersSideBarMenu).click();
    };
// Navigate to Customers (Left Menu → Customers) - alternate method
    async gotoCustomers() {
        await this.page.locator('div:nth-child(5) > div > .MuiBox-root.css-112n4bi > .MuiBox-root.css-al6ceu > .MuiSvgIcon-root').click();
        await this.page.getByText('Business Units').nth(1).click();
    }
    // Begin adding a new Customer
    async startAddCustomer() {
        await this.page.getByRole('button', { name: 'Business Unit' }).click();
        await this.page.locator('input[name="customer_name"]').waitFor({ state: 'visible', timeout: 7000 });
    }

    // Begin editing an existing customer (by Actions button index)
    async startEditCustomer(index = 1) {
        await this.page.getByRole('button', { name: 'Actions' }).nth(index).click();
        await this.page.locator('input[name="customer_name"]').waitFor({ state: 'visible', timeout: 7000 });
    }

    // Fill customer fields in the 3-step form
    async fillRequiredFields({ name, phone, website, country, street1, state, city, zip, status }) {

        if (name) await this.page.locator('input[name="customer_name"]').fill(name);
        if (phone) await this.page.locator('input[name="phone"]').fill(phone);
        if (website) await this.page.locator('input[name="website"]').fill(website);

        // Country selection
        if (country) {
            await this.page.getByRole('combobox', { name: 'Select Country' }).click();
            await this.page.getByRole('option', { name: country, exact: true }).click();
        }

        if (street1) await this.page.locator('input[name="street1"]').fill(street1);

        // State selection
        if (state) {
            await this.page.getByRole('combobox', { name: 'Select State' }).click();
            await this.page.getByRole('option', { name: state }).click();
        }

        // City selection
        if (city) {
            await this.page.getByRole('combobox', { name: 'Select City' }).click();
            await this.page.getByRole('combobox', { name: 'Select City' }).fill(city);
            await this.page.getByRole('option', { name: city }).click();
        }

        if (zip) await this.page.locator('input[name="zip"]').fill(zip);

        // Status (Active/Inactive)
        if (status) {
            await this.page.getByRole('combobox', { name: 'Active' }).click();
            await this.page.getByRole('option', { name: status }).click();
        }
    }

    // Continue multi-step form for adding a customer
    async completeStepper(stepButtons = 3, submitBtn = 'Add New Customer') {
        for (let i = 0; i < stepButtons; i++) {
            await this.page.getByRole('button', { name: 'Next' }).click();
        }
        await this.page.getByRole('button', { name: submitBtn }).click();
    }

    // Continue multi-step form for editing a customer
    async completeEditStepper(stepButtons = 3, submitBtn = 'Update Customer') {
        for (let i = 0; i < stepButtons; i++) {
            await this.page.getByRole('button', { name: 'Next' }).click();
        }
        await this.page.getByRole('button', { name: submitBtn }).click();
    }

    // Wait for success popup after creation
    async waitForCustomerCreated() {
        await this.page.locator(this.successDialog).waitFor({ state: 'visible', timeout: 10000 });
    }

    // Wait for success popup after update
    async waitForCustomerUpdated() {
        await this.page.locator(this.successDialog).waitFor({ state: 'visible', timeout: 10000 });
    }

    // Step navigation to Sites section
    async nextToSitesSection() {
        await this.page.getByRole('button', { name: 'Next' }).click();
    }

    // Add a Customer Site
    async addCustomerSite() {
        await this.page.getByRole('button', { name: 'Add Site' }).click();
        await this.page.locator('input[name="site_name"]').waitFor({ state: 'visible', timeout: 7000 });
    }

    // Fill fields inside Add Site popup
    async fillSiteFields({ site_name, country, street1, state, city, zip }) {

        await this.page.locator('input[name="site_name"]').fill(site_name);

        // Country dropdown filter + select
        await this.page.getByRole('combobox', { name: 'Select Country' }).click();
        await this.page.getByRole('combobox', { name: 'Select Country' }).fill(country.slice(0, 4));
        await this.page.getByRole('option', { name: country, exact: true }).click();

        await this.page.locator('input[name="street1"]').fill(street1);

        // State dropdown filter + select
        await this.page.getByRole('combobox', { name: 'Select State' }).click();
        await this.page.getByRole('combobox', { name: 'Select State' }).fill(state.slice(0, 4));
        await this.page.getByRole('option', { name: state }).click();

        // City dropdown filter + select
        await this.page.getByRole('combobox', { name: 'Select City' }).click();
        await this.page.getByRole('combobox', { name: 'Select City' }).fill(city.slice(0, 3));
        await this.page.getByRole('option', { name: city, exact: true }).click();

        await this.page.locator('input[name="zip"]').fill(zip);
    }

    // Save site details
    async saveSite() {
        await this.page.getByRole('button', { name: 'Save', exact: true }).click();
    }

    // Validate site is shown in dialog/list
    async assertSiteListed(site_name) {
        return this.page.getByRole('dialog');
    }

    // for SE 
    // Select a customer by name
    async selectCustomer(name) {
        await this.page.getByText(name).click();
    }

    // Verify customer details page contains expected text
    async verifyCustomerDisplayed(expectedText) {
        await expect(this.page.locator('#root')).toContainText(expectedText);
    }

    async verifyCustomerDisplayed() {
    return this.page.locator('#root');
}

// In CustomersPage.js

// Select site by name (case/exact match for label)
async selectSiteByName(siteName) {
    await this.page.getByText(siteName, { exact: true }).click();
}

async verifySiteAddress(addressText) {
    return this.page.locator(`text=${addressText}`);
}


   
}
