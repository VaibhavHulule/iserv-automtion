import { entity } from '../utils/entity/entity.js';

export class ServiceReportsPage {
  constructor(page) { this.page = page; }

  async openServiceReportsMenu(menuLabel = entity('serviceReport')) {
    await this.page.getByLabel(menuLabel, { exact: true }).click();
  }

  async clickCreateServiceReport(createButton = entity('serviceReport', 'createButton')) {
    await this.page.getByRole('button', { name: createButton, exact: true }).click();
  }

  async selectReportType(reportTypeCombobox, reportTypeOption) {
    await this.page.getByRole('combobox', { name: reportTypeCombobox }).click();
    await this.page.getByRole('option', { name: reportTypeOption }).click();
  }

  async fillReportName(nameTextbox, reportName) {
    const textbox = this.page.getByRole('textbox', { name: nameTextbox });
    await textbox.click();
    await textbox.fill(reportName);
  }

  async pickDate(chooseDateButton, dateGridcell) {
    await this.page.getByRole('button', { name: chooseDateButton }).click();
    await this.page.getByRole('gridcell', { name: dateGridcell }).click();
  }

  async selectTicket(ticketCombobox, ticketOption) {
    await this.page.getByRole('combobox', { name: ticketCombobox }).click();
    const option = this.page
      .getByRole('option')
      .filter({ hasText: ticketOption })
      .first();
    await option.click();
  }

  async fillDescription(descriptionTextbox, description) {
    const textbox = this.page.getByRole('textbox', { name: descriptionTextbox });
    await textbox.click();
    await textbox.fill(description);
  } 

  async clickFilterByText(filterLocator, filterText) {
    await this.page.locator(filterLocator).filter({ hasText: new RegExp(filterText) }).first().click();
  }

  async openReportByTitle(reportTitle) {
    await this.page.getByText(reportTitle).click();
  }

  async canvasClicks(canvasClicks) {
    for (const pos of canvasClicks) {
      await this.page.locator('canvas').click({ position: pos });
    }
  }

  async submitForApproval(submitButton) {
    await this.page.getByRole('button', { name: submitButton }).click();
  }

  getSuccessMessage(alertRole) {
    return this.page.getByRole(alertRole);
  }
  async clickAddWorkLog(addWorkLogButton) {
  await this.page.getByRole('button', { name: addWorkLogButton }).click();
}

async fillWorkHours(hoursPlaceholder, workHours) {
  await this.page.getByPlaceholder(hoursPlaceholder).click();
  await this.page.getByPlaceholder(hoursPlaceholder).fill(workHours);
}

async fillWorkLogDescription(descriptionTextbox, workLogDescription) {
  const textbox = this.page.getByRole('textbox', { name: descriptionTextbox });
  await textbox.click();
  await textbox.fill(workLogDescription);
}

async clickSaveWorkLog(saveButton) {
  await this.page.getByRole('button', { name: saveButton }).click();
}

getWorkLogSuccessMessage(successSelector) {
  return this.page.locator(successSelector);
}
async clickAddMaterialsLog(addMaterialsLogButton) {
  await this.page.getByRole('button', { name: addMaterialsLogButton }).click();
}

async selectMaterial(materialCombobox, materialOption) {
  await this.page.getByRole('combobox', { name: materialCombobox }).first().click();
  await this.page.getByRole('option', { name: materialOption, exact: true }).click();
}


async fillMaterialQuantity(quantityPlaceholder, materialQuantity) {
  await this.page.getByPlaceholder(quantityPlaceholder).click();
  await this.page.getByPlaceholder(quantityPlaceholder).fill(materialQuantity);
}

async fillLogDescription(descriptionTextbox, logDescription) {
  const textbox = this.page.getByRole('textbox', { name: descriptionTextbox });
  await textbox.click();
  await textbox.fill(logDescription);
}

async clickSaveMaterialsLog(saveButton) {
  await this.page.getByRole('button', { name: saveButton }).click();
}

getMaterialsLogSuccessMessage(successSelector) {
  return this.page.locator(successSelector);
}

async saveServiceReport(saveButton) {
  await this.page.getByRole('button', { name: saveButton }).click();
}

// ✅ NEW METHOD ( code refactored)
async searchAndEditServiceReport(searchText, updatedName) {
  const searchBox = this.page.getByRole('textbox', { name: 'Search...' });

  // Search
  await searchBox.click();
  await searchBox.fill(searchText);
 
  // Click edit
  await this.page.getByRole('button', { name: entity('serviceReport', 'editNameButton') }).click();

  const nameTextbox = this.page.getByRole('textbox', { name: entity('serviceReport', 'nameTextbox') });

  // Clear + update (cleaner than ArrowRight spam)
  await nameTextbox.click();
  await nameTextbox.fill(updatedName);

  // Save
  await this.page.getByRole('button', { name: entity('serviceReport', 'saveNameButton') }).click();
}

async searchAndDeleteServiceReport(updatedName) {
  const searchBox = this.page.getByRole('textbox', { name: 'Search...' });

  // Search
  await searchBox.click();
  await searchBox.fill(updatedName);
 await this.page.waitForTimeout(1000); // Wait for search results to update
  // Click delete 
  await this.page.getByRole('button', { name: entity('serviceReport', 'deleteButton') }).click();
  // await expect(page.getByRole('dialog', { name: 'Delete Service Report?' })).toBeVisible();

  await this.page.getByRole('button', { name: 'Delete' }).click();
  
  await searchBox.click();
  await searchBox.fill(updatedName);

  
}

}