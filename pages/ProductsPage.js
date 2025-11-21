export class ProductsPage {
    constructor(page) {
        this.page = page;

        //  Navigation & Tabs 
        this.productsMenu = "//p[normalize-space()='Products & Services']";
        this.scopeItemTab = "//button[contains(., 'Scope Item')]";

        // Add buttons
        this.addNewBtn = "//button[contains(., 'Scope Item')]";
        this.materialsTab = "Materials";
        this.materialAddBtn = "Material Item";

        // Messages & Alerts
        this.successMessageContainer = "#swal2-html-container";
        this.okButton = 'button:has-text("OK")';
        this.errorAlert = 'div[role="alert"], .swal2-html-container:has-text("Something went wrong")';
    }

    
    // NAVIGATE TO SCOPE ITEMS
   
    async gotoScopeItems() {
        await this.page.getByRole('button', { name: 'Service Hub' }).click();
        await this.page.getByLabel('Products & Services').getByText('Products & Services').click();
        await this.page.getByRole('button', { name: 'Scope Item' }).click();
    }

    // MATERIAL ITEMS
 
    async gotoMaterialItems() {
        await this.page.getByRole('button', { name: 'Service Hub' }).click();
        await this.page.getByLabel('Products & Services').click();
        await this.page.getByRole('tab', { name: this.materialsTab }).click();
        await this.page.getByRole('button', { name: this.materialAddBtn }).click();

        // Wait for material creation form
        await this.page
            .getByRole('textbox', { name: 'Please enter name for the Item' })
            .waitFor({ state: 'visible', timeout: 7000 });
    }

    // Fill Material Item form
    async fillMaterialItemForm({ name, number, description, pricePerPc, costPerPc, unit, status }) {
        await this.page.getByRole('textbox', { name: 'Please enter name for the Item' }).fill(name);
        await this.page.getByRole('textbox', { name: 'Please enter number for the Item' }).fill(number);
        await this.page.getByRole('textbox', { name: 'Please enter item description...' }).fill(description);

        await this.page.getByPlaceholder('Please enter price per pc').fill(pricePerPc);
        await this.page.getByPlaceholder('Please enter cost per pc').fill(costPerPc);

        // Unit dropdown
        await this.page.getByRole('combobox', { name: 'Per Piece' }).click();
        await this.page.getByRole('option', { name: unit }).first().click();

        // Status dropdown
        await this.page.getByRole('combobox', { name: status }).click();
        await this.page.getByRole('option', { name: status }).first().click();
    }

    
    // SCOPE ITEM FORM
 
    async fillScopeItemForm({ name, number, description, pricePerHr, costPerHr, timeDuration, unit, status }) {
        await this.page.getByRole('textbox', { name: 'Please enter name for the Item' }).fill(name);
        await this.page.getByRole('textbox', { name: 'Please enter number for the Item' }).fill(number);
        await this.page.getByRole('textbox', { name: 'Please enter item description...' }).fill(description);

        await this.page.getByPlaceholder('Please enter price per hr').fill(pricePerHr);
        await this.page.getByPlaceholder('Please enter cost per hr').fill(costPerHr);
        await this.page.getByPlaceholder('Please enter time duration').fill(timeDuration);

        // Unit dropdown
        await this.page.getByRole('combobox', { name: unit }).click();
        await this.page.getByRole('option', { name: unit }).first().click();

        // Status dropdown
        await this.page.getByRole('combobox', { name: status }).click();
        await this.page.getByRole('option', { name: status }).first().click();
    }

    // Submit Scope Item
    async submitScopeItem() {
        await this.page.getByRole('button', { name: 'Submit' }).click();
    }

    // Wait for success OR error
    async waitForScopeItemCreated() {
        const success = this.page.locator(this.successMessageContainer);
        const error = this.page.locator(this.errorAlert);

        await Promise.race([
            success.waitFor({ state: 'visible', timeout: 10000 }),
            error.waitFor({ state: 'visible', timeout: 10000 })
        ]);

        // If error appears, fail the test
        if (await error.isVisible()) {
            const msg = await error.textContent();
            throw new Error('Scope Item creation failed: ' + msg);
        }
    }

    // Click OK on popup
    async confirmSuccess() {
        await this.page.getByRole('button', { name: 'OK' }).click();
    }

    // EXPENSE ITEMS
   
    async gotoExpenseItems() {
        await this.page.getByRole('button', { name: 'Service Hub' }).click();
        await this.page.getByLabel('Products & Services').click();
        await this.page.getByRole('tab', { name: 'Expenses' }).click();
        await this.page.getByRole('button', { name: 'Expense Item' }).click();

        await this.page
            .getByRole('textbox', { name: 'Please enter name for the Item' })
            .waitFor({ state: 'visible', timeout: 7000 });
    }

    async fillExpenseItemForm({ name, number, description, priceForExpense, costForExpense, unit, status }) {
        await this.page.getByRole('textbox', { name: 'Please enter name for the Item' }).fill(name);
        await this.page.getByRole('textbox', { name: 'Please enter number for the Item' }).fill(number);
        await this.page.getByRole('textbox', { name: 'Please enter item description...' }).fill(description);

        await this.page.getByPlaceholder('Please enter price for expense').fill(priceForExpense);
        await this.page.getByPlaceholder('Please enter cost for expense').fill(costForExpense);

        // Unit dropdown (Lumpsum -> Per Piece etc.)
        await this.page.getByRole('combobox', { name: 'Lumpsum' }).click();
        await this.page.getByRole('option', { name: unit }).first().click();

        // Status dropdown
        await this.page.getByRole('combobox', { name: status }).click();
        await this.page.getByRole('option', { name: status, exact: true }).first().click();
    }
}
