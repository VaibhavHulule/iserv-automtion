import { expect } from '@playwright/test';

export class RolePage {
  constructor(page) {
    this.page = page;
  }

  // Navigate to Roles page from sidebar/menu
  async goToRoles() {
    await this.page.getByLabel('Roles').getByText('Roles').click();
  }

  // Click Create Role button and wait for modal to appear
  async clickCreateRole(buttonLabel) {
    await this.page.getByRole('button', { name: buttonLabel }).click();
    await this.page.getByRole('heading', { name: 'Create New Role' }).waitFor();
  }

  // Fill the Create Role form (Role Name + Entity + Agent Type + Permission)
  async fillRoleForm({ roleName, entityOption, agentType }) {
    const dialog = this.page.locator('[role="dialog"]');

    // Fill Role Name
    await dialog.locator('input[name="role_name"]').fill(roleName);

    // Select Role Type combobox
    const roleTypeCombo = dialog.locator('[role="combobox"]').filter({ hasText: entityOption });

    // If matching combobox not found, click the first one
    if (await roleTypeCombo.count() === 0) {
      await dialog.locator('[role="combobox"]').nth(0).click();
    } else {
      await roleTypeCombo.first().click();
    }
    await this.page.getByRole('option', { name: entityOption }).click();

    // Select Agent Type combobox (2nd dropdown)
    await dialog.locator('[role="combobox"]').nth(1).click();
    await this.page.getByRole('option', { name: agentType }).click();

    // Optional: Click permission checkbox only if available
    const permission = dialog.getByLabel('View (Locked because Create', { exact: false });
    if (await permission.count() > 0) {
      await permission.first().click();
    }
  }

  // Submit the Create Role form
  async submitRole(createButton) {
    const dialog = this.page.locator('[role="dialog"]');
    await dialog.getByRole('button', { name: createButton }).click();
  }

  // Returns success modal container
  successModal() {
    return this.page.locator('#swal2-html-container');
  }

  // Confirms the success popup
  async confirmSuccessModal(okButton) {
    await this.page.getByRole('button', { name: okButton }).click();
  }

  // Opens permissions page for a role using Name + Agent Type + optional Created date
  async openRolePermissions(roleName, agentType, created) {
    // Ensure the grid is visible
    await this.page.locator('.MuiDataGrid-row').first().waitFor({ state: 'visible' });

    // Locate row based on role + agent type
    let row = this.page.locator(`.MuiDataGrid-row:has-text("${roleName}"):has-text("${agentType}")`);

    // Add created date filter if provided
    if (created) {
      row = row.filter({ hasText: created });
    }

    // Ensure the target row is visible
    await expect(row.first()).toBeVisible();

    // Click the permissions button (usually the 2nd action button)
    await row.first().locator('button').nth(1).click();

    // Wait for Permissions heading
    await this.page.getByRole('heading', { name: 'Permissions', exact: true }).waitFor();
  }

  // Returns the Permissions modal heading locator
  permissionModalHeading() {
    return this.page.getByRole('heading', { name: 'Permissions', exact: true });
  }
}
