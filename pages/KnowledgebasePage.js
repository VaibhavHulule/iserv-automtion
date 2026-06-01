exports.KnowledgebasePage =
class KnowledgebasePage {
  constructor(page) {
    this.page = page;

    // --- Locators ---
    this.knowledgebaseLabel = "//label[normalize-space()='Knowledgebase']";
    this.categoriesLabel = "//label[normalize-space()='Categories']";
    this.addCategoryButton = "//button[normalize-space()='Document Category']";
    this.titleInput = "input[name='title']";
    this.descriptionEditor = ".jodit-wysiwyg";
    this.visibilityCombobox = "//div[@role='combobox']";
    this.internalNotesTextarea = "textarea[name='internalNotes']";
    this.saveButton = "//button[normalize-space()='Save']";
    this.searchBox = page.getByRole('textbox', { name: 'Search...' });
    // Success / Popups
    this.successMessageContainer = "#swal2-html-container";
    this.okButton = "//button[normalize-space()='OK']";
    // ---------- DELETE CONFIRMATION ----------
  this.confirmDeleteBtn = page
  .getByRole('dialog')
  .getByRole('button', { name: 'Delete' });

  }

  // -------------------------
  //      CATEGORY SECTION
  // -------------------------

  // Navigate to Knowledgebase main page
  async navigateToKnowledgebase() {
    await this.page.getByLabel('Knowledgebase').getByText('Knowledgebase').click();
  }

  // Navigate to Categories tab
  async navigateToCategories() {
    await this.page.getByLabel('Categories').getByText('Categories').click();
  }

  // Open "Add Category" popup
  async clickAddCategoryButton() {
    await this.page.getByRole('button', { name: 'Document Category' }).click();
  }

  // Set Title input
  async setCategoryTitle(title) {
    await this.page.locator(this.titleInput).fill(title);
  }

  // Set Description (Jodit editor)
  async setCategoryDescription(description) {
    await this.page.locator(this.descriptionEditor).fill(description);
  }

  // Select visibility option
  async setVisibility(option) {
    await this.page.getByRole('combobox', { name: option }).click();
    await this.page.getByRole('option', { name: option }).click();
  }

  // Set internal notes field
  async setInternalNotes(notes) {
    await this.page.locator(this.internalNotesTextarea).fill(notes);
  }

  // Click Save button
  async clickSaveButton() {
    await this.page.getByRole('button', { name: 'Save', exact: true }).click();
  }

  // Return success message locator (used for assertions)
  getSuccessMessage() {
    return this.page.locator(this.successMessageContainer);
  }

  // Click OK button in success popup
  async clickOKButton(okButtonName = 'OK') {
    await this.page.getByRole('button', { name: okButtonName }).click();
  }

  // -------------------------
  //      DOCUMENT UPLOAD
  // -------------------------

  // Click "Actions" dropdown → index-based (multiple rows)
  async clickActionsButton(actionsButtonIndex = 1) {
    await this.page.getByRole('button', { name: 'Actions' }).nth(actionsButtonIndex).click();
  }

  // Open Upload Documents modal
  async clickUploadDocumentsButton() {
    await this.page.getByRole('button', { name: 'Upload Documents' }).click();
  }

  // Set document title
  async setDocumentTitle(title) {
    await this.page.getByRole('dialog').locator('input[name="title"]').fill(title);
  }

  // Fill document description
  async setDocumentDescription(description) {
    await this.page.locator('.jodit-wysiwyg').fill(description);
  }

  // Set visibility for document (default: Public)
  async setDocumentVisibility(option = 'Public') {
    await this.page.getByRole('combobox', { name: option }).click();
    await this.page.getByRole('option', { name: option }).click();
  }

  // Select Attachment Type / Category dropdowns
  async selectAttachmentType(combobox, option) {
    await this.page.getByRole('combobox', { name: combobox }).click();
    await this.page.getByRole('option', { name: option }).click();
  }

  // Upload file for the document
  async uploadFile(placeholderText, filePath) {
    await this.page.getByText(placeholderText).click();

    // Click upload field and attach file
    await this.page
      .locator('div')
      .filter({ hasText: new RegExp(`^${placeholderText}`) })
      .nth(1)
      .setInputFiles(filePath);
  }

  // Click Upload button inside popup
  async clickUploadButton(uploadButtonName = 'Upload') {
    await this.page.getByRole('button', { name: uploadButtonName, exact: true }).click();
  }

  // for SE
  
  // In KnowledgebasePage class
async navigateToDocuments() {
  await this.page.getByLabel('Documents').getByText('Documents').click();
}
async confirmDelete() {
  await this.page.getByRole('dialog').waitFor();
  await this.confirmDeleteBtn.click();
}
async searchCategory(categoryTitle) {
  await this.searchBox.fill(categoryTitle);
}
};
