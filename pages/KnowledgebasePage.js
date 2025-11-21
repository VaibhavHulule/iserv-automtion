exports.KnowledgebasePage =
class KnowledgebasePage {
  constructor(page) {
    this.page = page;
    this.knowledgebaseLabel = "//label[normalize-space()='Knowledgebase']";
    this.categoriesLabel = "//label[normalize-space()='Categories']";
    this.addCategoryButton = "//button[normalize-space()='Document Category']";
    this.titleInput = "input[name='title']";
    this.descriptionEditor = ".jodit-wysiwyg";
    this.visibilityCombobox = "//div[@role='combobox']";
    this.internalNotesTextarea = "textarea[name='internalNotes']";
    this.saveButton = "//button[normalize-space()='Save']";
    this.successMessageContainer = "#swal2-html-container";
    this.okButton = "//button[normalize-space()='OK']";
  }

  async navigateToKnowledgebase() {
    await this.page.getByLabel('Knowledgebase').getByText('Knowledgebase').click();
  }

  async navigateToCategories() {
    await this.page.getByLabel('Categories').getByText('Categories').click();
  }

  async clickAddCategoryButton() {
    await this.page.getByRole('button', { name: 'Document Category' }).click();
  }

  async setCategoryTitle(title) {
    await this.page.locator(this.titleInput).fill(title);
  }

  async setCategoryDescription(description) {
    await this.page.locator(this.descriptionEditor).fill(description);
  }

  async setVisibility(option) {
    await this.page.getByRole('combobox', { name: option }).click();
    await this.page.getByRole('option', { name: option }).click();
  }

  async setInternalNotes(notes) {
    await this.page.locator(this.internalNotesTextarea).fill(notes);
  }

  async clickSaveButton() {
    await this.page.getByRole('button', { name: 'Save', exact: true }).click();
  }

  // Returns a Locator for the success message (critical for expect)
  getSuccessMessage() {
    return this.page.locator(this.successMessageContainer);
  }

  async clickOKButton(okButtonName = 'OK') {
    await this.page.getByRole('button', { name: okButtonName }).click();
  }

  // -- Document Upload Methods --

async clickActionsButton(actionsButtonIndex = 1) {
  await this.page.getByRole('button', { name: 'Actions' }).nth(actionsButtonIndex).click();
}

async clickUploadDocumentsButton() {
  await this.page.getByRole('button', { name: 'Upload Documents' }).click();
}

async setDocumentTitle(title) {
  await this.page.getByRole('dialog').locator('input[name="title"]').fill(title);
}

async setDocumentDescription(description) {
  await this.page.locator('.jodit-wysiwyg').fill(description);
}

async setDocumentVisibility(option = 'Public') {
  await this.page.getByRole('combobox', { name: option }).click();
  await this.page.getByRole('option', { name: option }).click();
}

async selectAttachmentType(combobox, option) {
  await this.page.getByRole('combobox', { name: combobox }).click();
  await this.page.getByRole('option', { name: option }).click();
}

async uploadFile(placeholderText, filePath) {
  await this.page.getByText(placeholderText).click();
  await this.page.locator('div').filter({ hasText: new RegExp(`^${placeholderText}`) }).nth(1).setInputFiles(filePath);
}

async clickUploadButton(uploadButtonName = 'Upload') {
  await this.page.getByRole('button', { name: uploadButtonName, exact: true }).click();
}

};
