export class CustomerUsersPage {
    constructor(page) {
        this.page = page;
    }

    // Navigate to login page and open Service Engineer login
    async gotoLoginPage() {
        await this.page.goto('https://iservna.ithena.io:3005/login');
        await this.page.getByText('I am Service Engineer /').click();
        await this.page.getByText('Login Here').click();
    }

    // Login as Service Engineer (SE)
    async loginSE(username, password) {
        await this.page.getByRole('textbox', { name: 'Email / Username' }).fill(username);
        await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
        await this.page.getByRole('button', { name: 'Login' }).click();
    }

    // Navigate to Customers section
    async gotoCustomersTab() {
        await this.page.getByLabel('Customers').getByText('Customers').click();
    }

    // Navigate to Users tab inside Customers
    async gotoUsersTab() {
        await this.page.getByLabel('Users').getByText('Users').click();
    }

    // Begin the "Add Customer User" process
    async startAddCustomerUser() {
        await this.page.getByRole('button', { name: 'Customer User' }).click();
    }

    // Select customer from dropdown
    async selectCustomer(name) {
        await this.page.getByRole('combobox', { name: 'Select Customer' }).click();
        await this.page.getByRole('option', { name }).click();
    }

    // Fill first name field
    async fillFirstName(name) {
        await this.page.locator('input[name="first_name"]').fill(name);
    }

    // Fill last name field
    async fillLastName(name) {
        await this.page.locator('input[name="last_name"]').fill(name);
    }

    // Fill email ID
    async fillEmail(email) {
        await this.page.locator('input[name="email"]').fill(email);
    }

    // Fill phone number (spinbutton input)
    async fillPhone(phone) {
        await this.page.getByRole('spinbutton').fill(phone);
    }

    // Select status (Active / Inactive)
    async selectStatus(status = "Active") {
        await this.page.getByRole('combobox', { name: 'Active' }).click();
        await this.page.getByRole('option', { name: status, exact: true }).click();
    }

    // Fill internal notes
    async fillNotes(notes) {
        await this.page.locator('textarea[name="notes"]').fill(notes);
    }

    // Fill username for customer user
    async fillUsername(username) {
        await this.page.locator('input[name="username"]').fill(username);
    }

    // Save customer user record
    async saveCustomerUser() {
        await this.page.getByRole('button', { name: 'Save', exact: true }).click();
    }

    // Wait until success popup (SweetAlert) appears
    async waitForUserCreated() {
        await this.page.locator('#swal2-html-container')
            .waitFor({ state: 'visible', timeout: 10000 });
    }

    // Locator for duplicate user alert (error validation)
    async getDuplicateUserAlert() {
        return this.page.getByRole('alert');
    }

     // Verify that a specific user exists in the Users table
  async verifyUserExists(fullName) {
    const usersTable = this.page.getByRole('rowgroup');
    await expect(usersTable).toContainText(fullName);
  }

  // Optional: Wait for Users table to load
  async waitForUsersTable() {
    await this.page.getByRole('rowgroup').waitFor({ state: 'visible', timeout: 10000 });
  }
}
