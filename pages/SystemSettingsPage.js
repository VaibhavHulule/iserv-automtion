exports.SystemSettingsPage =
class SystemSettingsPage {
  constructor(page) {
    this.page = page;
  }

  // ---------------------- NAVIGATION ----------------------
  async openUserMenu(menuText) {
    await this.page.getByText(menuText).first().click();
  }

  async openSystemSettings(settingsText) {
    await this.page.getByText(settingsText).click();
  }

  async openApplicationSettings(labelText) {
    await this.page
      .getByLabel(labelText, { exact: true })
      .getByText(labelText, { exact: true })
      .click();
  }

  // ---------------------- TIMEZONE SETTINGS ----------------------
  async openTimezoneDropdown(comboboxName) {
    await this.page.getByRole('combobox', { name: comboboxName }).click();
  }

  async searchAndSelectTimezone(comboboxName, searchText, optionName) {
    const dropdown = this.page.getByRole('combobox', { name: comboboxName });
    await dropdown.click();
    await dropdown.fill(searchText);
    await this.page.getByRole('option', { name: optionName }).click();
  }

  async saveSettings(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }

  getSuccessMessage(selector) {
    return this.page.locator(selector);
  }

  async clickOK(okButtonName) {
    await this.page.getByRole('button', { name: okButtonName }).click();
  }

  // ---------------------- BRANDING LOGO UPLOAD ----------------------
  async openBrandingLogosTab(tabName) {
    await this.page.getByRole('tab', { name: tabName }).click();
  }

  async clickChooseImage(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }

  async setLogoFile(imagePath) {
    await this.page.locator('input[type="file"]').setInputFiles(imagePath);
  }

  async clickUpload(buttonName) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }

  // ---------------------- NAMING CONVENTIONS ----------------------
  /**
   * Recorded flow: User menu → System Settings → Application Settings → Naming Conventions tab.
   * @param {import('../test-data/QA/NamingConventionsData.json')} nav
   */
  async navigateToNamingConventions(nav) {
    await this.openUserMenu(nav.userMenuText);
    await this.openSystemSettings(nav.systemSettingsText);

    if (nav.applicationSettingsLabel) {
      await this.openApplicationSettings(nav.applicationSettingsLabel);
    }

    const tabName = nav.namingConventionsTab || nav.namingConventionsSection;
    if (!tabName) {
      throw new Error('NamingConventionsData.navigation: set namingConventionsTab');
    }

    await this.page.getByRole('tab', { name: tabName }).click();
    await this.page.getByRole('table').waitFor({ state: 'visible', timeout: 20000 });
  }

  async openNamingConventionsTab(tabName) {
    await this.page.getByRole('tab', { name: tabName }).click();
  }

  /**
   * @param {string | string[]} rowLabels - Row label(s) in the first column, e.g. "Ticket" or ["Invoice", "Invoices"]
   */
  async findNamingConventionRow(rowLabels) {
    const labels = (Array.isArray(rowLabels) ? rowLabels : [rowLabels]).filter(Boolean);
    const table = this.page.getByRole('table');
    await table.waitFor({ state: 'visible', timeout: 20000 });

    for (const label of labels) {
      const row = table.getByRole('row').filter({
        has: this.page.getByText(label, { exact: true }),
      }).first();
      try {
        await row.waitFor({ state: 'visible', timeout: 3000 });
        return row;
      } catch {
        // try next label
      }
    }

    const rows = table.getByRole('row');
    const rowCount = await rows.count();
    for (let i = 0; i < rowCount; i++) {
      const row = rows.nth(i);
      const rowText = ((await row.innerText()) || '').toLowerCase();
      for (const label of labels) {
        if (rowText.includes(label.toLowerCase())) {
          return row;
        }
      }
    }

    throw new Error(`Naming conventions row not found for: ${labels.join(', ')}`);
  }

  /**
   * Reads Namespace, Description, and Display Name from the Naming Conventions table row.
   * Display Name = singular label in the app; Description often holds the plural menu label.
   * @param {string | string[]} rowLabel
   * @param {{ namespaceIndex?: number, descriptionIndex?: number, displayNameIndex?: number }} columns
   */
  _cleanCellValue(value) {
    return (value || '').replace(/\u200b/g, '').trim();
  }

  _isPlaceholderText(value) {
    const text = this._cleanCellValue(value);
    if (!text) return true;
    return (
      /^display name for\b/i.test(text) ||
      /^e\.g\./i.test(text) ||
      /^enter\b/i.test(text)
    );
  }

  async readEntityNamesFromNamingTable(rowLabel, columns = {}) {
    const namespaceIndex = columns.namespaceIndex ?? 0;
    const descriptionIndex = columns.descriptionIndex ?? 1;
    const displayNameIndex = columns.displayNameIndex ?? 2;

    const row = await this.findNamingConventionRow(rowLabel);
    const labelFallback = Array.isArray(rowLabel) ? rowLabel[0] : rowLabel;
    await row
      .getByText(labelFallback, { exact: true })
      .click({ timeout: 5000 })
      .catch(() => row.click({ timeout: 5000 }).catch(() => {}));

    const textboxes = row.getByRole('textbox');
    const count = await textboxes.count();

    const readAt = async (index) => {
      if (count > index) {
        return this._cleanCellValue(await textboxes.nth(index).inputValue());
      }
      return '';
    };

    const namespace = await readAt(namespaceIndex);
    const description = await readAt(descriptionIndex);
    const displayName = await readAt(displayNameIndex);

    const titleCase = (value) =>
      value ? `${value.charAt(0).toUpperCase()}${value.slice(1)}` : value;

    const singularRaw = !this._isPlaceholderText(displayName)
      ? displayName
      : !this._isPlaceholderText(namespace)
        ? namespace
        : labelFallback;

    const pluralRaw =
      description &&
      !this._isPlaceholderText(description) &&
      description.toLowerCase() !== singularRaw.toLowerCase()
        ? description
        : singularRaw.endsWith('s')
          ? singularRaw
          : `${singularRaw}s`;

    return {
      singular: titleCase(singularRaw),
      plural: titleCase(pluralRaw),
      namespace,
      description,
      displayName,
    };
  }

  /**
   * @param {import('../test-data/QA/NamingConventionsData.json')} config
   * @param {'ticket'|'quote'|'invoice'|'serviceReport'} entityKey
   */
  async readEntityNamesForKey(config, entityKey) {
    const fields = config.fieldLabels[entityKey];

    if (config.readStrategy === 'namingTable' && fields.rowLabel) {
      const rowLabels = fields.rowLabels ?? [fields.rowLabel];
      const names = await this.readEntityNamesFromNamingTable(
        rowLabels,
        config.tableColumns,
      );
      return { singular: names.singular, plural: names.plural };
    }

    if (config.readStrategy === 'row' && fields.rowLabel) {
      const row = this.page.getByRole('table').getByRole('row').filter({
        has: this.page.getByText(fields.rowLabel, { exact: true }),
      }).first();
      const inputs = row.getByRole('textbox');
      const count = await inputs.count();
      if (count >= 2) {
        return {
          singular: (await inputs.nth(0).inputValue()).trim(),
          plural: (await inputs.nth(1).inputValue()).trim(),
        };
      }
    }

    throw new Error(`Could not read naming convention for entity "${entityKey}"`);
  }
};
