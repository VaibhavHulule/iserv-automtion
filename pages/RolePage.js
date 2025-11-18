import { expect } from '@playwright/test';

export class RolePage {
  constructor(page) {
    this.page = page;
  }

  async goToRoles() {
    await this.page.getByLabel('Roles').getByText('Roles').click();
  }

  async clickCreateRole(buttonLabel) {
    await this.page.getByRole('button', { name: buttonLabel }).click();
    await this.page.getByRole('heading', { name: 'Create New Role' }).waitFor();
  }

  async fillRoleForm({ roleName, entityOption, agentType }) {
    const dialog = this.page.locator('[role="dialog"]');
    await dialog.locator('input[name="role_name"]').fill(roleName);

    // Role Type combobox
    const roleTypeCombo = dialog.locator('[role="combobox"]').filter({ hasText: entityOption });
    if (await roleTypeCombo.count() === 0) {
      await dialog.locator('[role="combobox"]').nth(0).click();
    } else {
      await roleTypeCombo.first().click();
    }
    await this.page.getByRole('option', { name: entityOption }).click();

    // Agent Type combobox
    await dialog.locator('[role="combobox"]').nth(1).click();
    await this.page.getByRole('option', { name: agentType }).click();

    // (Optional) Click permission checkbox if needed
    const permission = dialog.getByLabel('View (Locked because Create', { exact: false });
    if (await permission.count() > 0) {
      await permission.first().click();
    }
  }

  async submitRole(createButton) {
    const dialog = this.page.locator('[role="dialog"]');
    await dialog.getByRole('button', { name: createButton }).click();
  }

  successModal() {
    return this.page.locator('#swal2-html-container');
  }

  async confirmSuccessModal(okButton) {
    await this.page.getByRole('button', { name: okButton }).click();
  }

  // View permissions for a specific role, agent type, and (optionally) creation date.
  async openRolePermissions(roleName, agentType, created) {
    await this.page.locator('.MuiDataGrid-row').first().waitFor({ state: 'visible' });
    // Compound selector for unique row
    let row = this.page.locator(`.MuiDataGrid-row:has-text("${roleName}"):has-text("${agentType}")`);
    if (created) {
      row = row.filter({ hasText: created });
    }
    // Use .first() to ensure exactly one, or pass created for uniqueness
    await expect(row.first()).toBeVisible();
    await row.first().locator('button').nth(1).click();
    await this.page.getByRole('heading', { name: 'Permissions', exact: true }).waitFor();
  }

  permissionModalHeading() {
    return this.page.getByRole('heading', { name: 'Permissions', exact: true });
  }
}
