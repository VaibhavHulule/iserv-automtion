export class CustomerUsersPage {
    constructor(page) {
        this.page = page;
        this.customerSideBarMenu = page.getByLabel('Business Units').first();
        this.usersSideBarMenu = page.getByLabel('Operators').first();
        this.addCustomerUserBtn = "//button[normalize-space()='Operator']";

    }

    // Navigate to login page and open Service Engineer login
    // async gotoLoginPage() {
    //     await this.page.goto('https://iservna.ithena.io:3005/login');
    //     await this.page.getByText('I am Service Engineer /').click();
    //     await this.page.getByText('Login Here').click();
    // }

    // // Login as Service Engineer (SE)
    // async loginSE(username, password) {
    //     await this.page.getByRole('textbox', { name: 'Email / Username' }).fill(username);
    //     await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
    //     await this.page.getByRole('button', { name: 'Login' }).click();
    // }

    // Navigate to Customers section
    async gotoCustomersTab() {
        await this.page.locator(this.customerSideBarMenu).click();
        //await this.customerSideBarMenu.click();

    };

    async EditCustomerUser(searchUser,) {
        await this.page.getByRole('textbox', { name: 'Search...' }).fill(searchUser);
        await this.page.getByRole('button', { name: 'Actions' }).nth(1).click();
    };
    async deleteCustomerUser(searchUser,) {
        await this.page.getByRole('textbox', { name: 'Search...' }).fill(searchUser);
        await this.page.getByRole('button', { name: 'Actions' }).nth(3).click();
    };
    // Navigate to Users tab inside Customers
    async gotoUsersTab() {
        await this.customerSideBarMenu.waitFor({ state: 'visible' });
        await this.customerSideBarMenu.click();

        await this.usersSideBarMenu.waitFor({ state: 'visible' });
        await this.usersSideBarMenu.click();
    }

    // Begin the "Add Customer User" process
    async startAddCustomerUser() {
        await this.page.locator(this.addCustomerUserBtn).click();
    };

    // Select customer from dropdown
    async selectCustomer(name) {
        await this.page.getByRole('combobox', { name: 'Select Business Unit' }).click();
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
        await this.page.locator('[name="phone"]').fill(phone);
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
    // Click Update button to save changes when editing a customer user
async updateCustomerUser() {
    await this.page.getByRole('button', { name: 'Update', exact: true }).click();
}
    // Wait until success popup (SweetAlert) appears
    async waitForUserCreated() {
        // await this.page.locator('#swal2-html-container')
        //     .waitFor({ state: 'visible', timeout: 10000 });

        await expect(page.getByRole('alert')).toContainText('The Customer user has been created successfully');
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
