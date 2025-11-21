export class CustomerUsersPage {
    constructor(page) {
        this.page = page;
    }

    async gotoLoginPage() {
        await this.page.goto('https://iservna.ithena.io:3005/login');
        await this.page.getByText('I am Service Engineer /').click();
        await this.page.getByText('Login Here').click();
    }

    async loginSE(username, password) {
        await this.page.getByRole('textbox', { name: 'Email / Username' }).fill(username);
        await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
        await this.page.getByRole('button', { name: 'Login' }).click();
    }

    async gotoCustomersTab() {
        await this.page.getByLabel('Customers').getByText('Customers').click();
    }

    async gotoUsersTab() {
        await this.page.getByLabel('Users').getByText('Users').click();
    }

    async startAddCustomerUser() {
        await this.page.getByRole('button', { name: 'Customer User' }).click();
    }

    async selectCustomer(name) {
        await this.page.getByRole('combobox', { name: 'Select Customer' }).click();
        await this.page.getByRole('option', { name }).click();
    }

    async fillFirstName(name) {
        await this.page.locator('input[name="first_name"]').fill(name);
    }

    async fillLastName(name) {
        await this.page.locator('input[name="last_name"]').fill(name);
    }

    async fillEmail(email) {
        await this.page.locator('input[name="email"]').fill(email);
    }

    async fillPhone(phone) {
        await this.page.getByRole('spinbutton').fill(phone);
    }

    async selectStatus(status = "Active") {
        await this.page.getByRole('combobox', { name: 'Active' }).click();
        await this.page.getByRole('option', { name: status, exact: true }).click();
    }

    async fillNotes(notes) {
        await this.page.locator('textarea[name="notes"]').fill(notes);
    }

    async fillUsername(username) {
        await this.page.locator('input[name="username"]').fill(username);
    }

    async saveCustomerUser() {
        await this.page.getByRole('button', { name: 'Save', exact: true }).click();
    }

    async waitForUserCreated() {
        await this.page.locator('#swal2-html-container').waitFor({ state: 'visible', timeout: 10000 });
    }

    // Addition for duplicate error assertion
    async getDuplicateUserAlert() {
        return this.page.getByRole('alert');
    }
}
