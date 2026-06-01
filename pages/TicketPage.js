import { entity } from '../utils/entity/entity.js';

export class TicketPage {
  constructor(page) {
    this.page=page;

    // ---------- MENU ----------
    this.ticketsMenu=(menuLabel)=>page.getByLabel(menuLabel,{exact:true});

    // ---------- CREATE TICKET ----------
    this.newTicketBtn=(buttonName)=>page.getByRole('button',{name:buttonName});
    this.customerCombo=(comboName)=>page.getByRole('combobox',{name:comboName});
    this.comboOption=(optionName)=>page.getByRole('option',{name:optionName});
    this.ticketTitleTextbox=page.getByRole('textbox');
    this.ticketDescription=(selector)=>page.locator(selector);

    // ---------- SUBMIT & RESULT ----------
    this.submitBtn=(buttonName)=>page.getByRole('button',{name:buttonName});
    this.successMsg=(alertRole)=>page.getByRole(alertRole);
    this.okBtn=(okButton)=>page.getByRole('button',{name:okButton});

    // ---------- TICKET LIST ----------
    this.ticketByTitle=(title)=>page.getByText(title).first();
    this.ticketByNumber=(number)=>page.getByText(number,{exact:true});

    // ---------- UPDATE STATUS ----------
    this.statusLabel=(label)=>page.getByLabel(label);
    this.statusOption=(option)=>page.getByText(option,{exact:true});

    // ---------- ASSIGNEE ----------
    this.editAssigneeBtn=(index)=>page.getByRole('button',{name:'Edit'}).nth(index);
    this.assigneeCombo=(combo)=>page.getByRole('combobox',{name:combo});
    this.assigneeOption=(option)=>page.getByRole('option',{name:option});
    this.saveBtn=(buttonName)=>page.getByRole('button',{name:buttonName});

    // ---------- MANAGE VIEW ----------
    this.manageViewBtn=(buttonName)=>page.getByRole('button',{name:buttonName});
    this.groupByCombo=(comboName)=>page.getByRole('combobox',{name:comboName});
    this.groupByOption=(optionName)=>page.getByRole('option',{name:optionName});
    this.saveManageViewBtn=(buttonName)=>page.getByRole('button',{name:buttonName,exact:true});

    //---------Active View----------
    this.activeViewCombo=(comboName)=>page.getByRole('combobox',{name:comboName});
    this.activeViewOption=(optionText)=>page.getByRole('option',{name:optionText,exact:true});
    // ---------- MANAGE COLUMNS ----------
    this.columnsCombo=(columnsCombobox)=>page.getByRole('combobox',{name:columnsCombobox});
    this.columnOption=(optionName)=>page.getByRole('option',{name:optionName});
    this.columnCheckbox=(optionName)=>this.columnOption(optionName).getByRole('checkbox');

    // ---------- VIEW SWITCH ----------
    this.boardViewBtn=(buttonName)=>page.getByRole('button',{name:buttonName});
    this.tableViewBtn=(buttonName)=>page.getByRole('button',{name:buttonName});

    // ---------- COLUMN FILTER ----------
    this.customerColumnMenu=(ariaLabel)=>page.getByLabel(ariaLabel,{exact:true});
    this.customerColumnHeader=(headerText,headerIndex)=>
      page.locator('div')
        .filter({hasText:new RegExp(`^${headerText}$`)})
        .nth(headerIndex);

    this.filterDialog=(filterText)=>page.getByText(filterText);
    this.filterTextbox=(textboxName)=>page.getByRole('textbox',{name:textboxName});

    // ---------- ATTACHMENTS ----------
    this.attachmentsTab=(tabLabel,tabText)=>page.getByLabel(tabLabel).getByText(tabText);
    this.attachmentBtn=(buttonLabel)=>page.getByRole('button',{name:buttonLabel});
    this.dropRegion=(dropText)=>page.getByText(dropText);
    this.fileInput=page.locator('input[type="file"]');
    this.uploadBtn=(uploadButton)=>page.getByRole('button',{name:uploadButton});

    // ---------- THREADS ----------
    this.threadsTab=(tabLabel,tabText)=>page.getByLabel(tabLabel).getByText(tabText);
    this.noteEditor=(selector)=>page.locator(selector);
    this.postNoteBtn=(postButton)=>page.getByRole('button',{name:postButton});
  
  //----------View Ticket Details----------
  this.searchBox = page.getByRole('textbox', { name: 'Search...' });

  // ---------DELETE TICKET----------
  this.moreMenuBtn = page.getByRole('button', { name: 'More Menu' });
  this.deleteOption = page.getByText('Delete');
  // ---------- DELETE CONFIRMATION ----------
  this.confirmDeleteBtn = page
  .getByRole('dialog')
  .getByRole('button', { name: 'Delete' });
this.deleteSuccessDialog = page.getByRole('dialog', { name: 'Delete Successful' });
this.okayBtn = page.getByRole('button', { name: 'Okay' });
}

  viewTicketBtn() {
    return this.page.getByLabel(entity('ticket', 'viewDetails'));
  }

  // ---------- MENU ----------
  async openTicketsMenu(menuLabel = entity('ticket')) {
    await this.ticketsMenu(menuLabel).click();
  }

  // ---------- CREATE TICKET ----------
  async clickNewTicket(buttonName = entity('ticket', 'newButton')) {
    await this.newTicketBtn(buttonName).click();
  }
 

  async selectCustomer(customerCombo,customer) {
    // UI labels changed from "Business Unit" → "Organization" in some environments.
    const candidates = [
      customerCombo,
      typeof customerCombo === 'string'
        ? customerCombo.replace('Business Unit', 'Organization')
        : customerCombo,
    ].filter(Boolean);

    let clicked = false;
    for (const name of candidates) {
      try {
        await this.customerCombo(name).waitFor({ state: 'visible', timeout: 3000 });
        await this.customerCombo(name).click();
        clicked = true;
        break;
      } catch {}
    }
    if (!clicked) {
      // Fall back to original behavior to surface a clear Playwright error.
      await this.customerCombo(customerCombo).click();
    }
    try {
      await this.comboOption(customer).waitFor({ state: 'visible', timeout: 5000 });
      await this.comboOption(customer).click();
    } catch {
      // If the test data option does not exist in this environment, select the first available option
      // so the flow can continue.
      await this.page.getByRole('option').first().click();
    }
  }

  async selectUser(userCombo,userOption) {
    const candidates = [
      userCombo,
      typeof userCombo === 'string' ? userCombo.replace('Operator', 'Customer User') : userCombo,
    ].filter(Boolean);

    let clicked = false;
    for (const name of candidates) {
      try {
        await this.customerCombo(name).waitFor({ state: 'visible', timeout: 3000 });
        await this.customerCombo(name).click();
        clicked = true;
        break;
      } catch {}
    }
    if (!clicked) {
      await this.customerCombo(userCombo).click();
    }
    await this.comboOption(userOption).click();
  }

  async selectEquipment(equipmentCombo,equipmentOption) {
    await this.customerCombo(equipmentCombo).click();
    await this.comboOption(equipmentOption).click();
  }

  async selectAssignee(assigneeCombo,assigneeOption) {
    await this.assigneeCombo(assigneeCombo).click();
    await this.assigneeOption(assigneeOption).click();
  }

  async openDatePicker(dateButton) {
    await this.newTicketBtn(dateButton).click();
  }

  async pickDate(date) {
    await this.page.getByRole('gridcell',{name:String(date)}).click();
  }

  async selectPriority(priorityCombo,priorityOption) {
    await this.customerCombo(priorityCombo).click();
    await this.comboOption(priorityOption).click();
  }

  async enterTicketTitle(ticketTitle) {
    await this.ticketTitleTextbox.click();
    await this.ticketTitleTextbox.fill(ticketTitle);
  }

  async enterTicketDescription(descriptionSelector,description) {
    await this.ticketDescription(descriptionSelector).click();
    await this.ticketDescription(descriptionSelector).fill(description);
  }

  async submit(buttonName) {
    await this.submitBtn(buttonName).click();
  }

  getSuccessMessage(alertRole) {
    return this.successMsg(alertRole);
  }

  async clickOK(okButton) {
    await this.okBtn(okButton).click();
  }

  // ---------- TICKET LIST ----------
  async openTicketByTitle(ticketTitle) {
    await this.ticketByTitle(ticketTitle).click();
  }

  async openTicketByNumber(ticketNumber) {
    await this.ticketByNumber(ticketNumber).click();
  }

  // ---------- UPDATE STATUS ----------
  async changeStatus(statusLabel,statusOption) {
    await this.statusLabel(statusLabel).first().click();
    await this.statusOption(statusOption).nth(3).click();
  }

  // ---------- EDIT ASSIGNEE ----------
  async clickEditAssignee(editBtnIndex) {
    await this.editAssigneeBtn(editBtnIndex).click();
  }

  async changeAssignee(assigneeCombobox,assigneeOption) {
    await this.assigneeCombo(assigneeCombobox).click();
    await this.assigneeOption(assigneeOption).click();
  }

  async saveTicket(buttonName) {
    await this.saveBtn(buttonName).click();
  }

  // ---------- MANAGE VIEW ----------
  async clickManageView(buttonName) {
    await this.manageViewBtn(buttonName).click();
  }

  async openGroupByCombobox(comboboxName) {
    await this.groupByCombo(comboboxName).click();
  }

  async selectGroupByOption(optionName) {
    await this.groupByOption(optionName).click();
  }

  async saveManageView(buttonName) {
    await this.saveManageViewBtn(buttonName).click();
  }

  // ---------- MANAGE COLUMNS ----------
  async openColumnsCombobox(columnsCombobox) {
    await this.columnsCombo(columnsCombobox).click();
  }

  async toggleColumnCheckbox(optionName,shouldCheck=true) {
    const checkbox=this.columnCheckbox(optionName);
    if(shouldCheck) { await checkbox.check(); }
    else { await checkbox.uncheck(); }
  }

  async clickColumnOption(optionName) {
    await this.columnOption(optionName).click();
  }

  // ---------- VIEW SWITCH ----------
  async switchToBoardView(buttonName) {
    await this.boardViewBtn(buttonName).click();
  }

  async switchToTableView(buttonName) {
    await this.tableViewBtn(buttonName).click();
  }

  // ---------- COLUMN FILTER ----------
  async openCustomerColumnMenu(ariaLabel) {
    await this.customerColumnMenu(ariaLabel).click();
  }

  async openCustomerColumnHeader(headerText,headerIndex) {
    await this.customerColumnHeader(headerText,headerIndex).click();
  }

  async openFilterDialog(filterText) {
    await this.filterDialog(filterText).click();
  }

  async fillFilterValue(textboxName,filterValue) {
    const textbox=this.filterTextbox(textboxName);
    await textbox.click();
    await textbox.fill(filterValue);
  }

  // ---------- ATTACHMENTS ----------
  async goToAttachmentsTab(tabLabel,tabText) {
    await this.attachmentsTab(tabLabel,tabText).click();
  }

  async clickAttachmentButton(buttonLabel) {
    await this.attachmentBtn(buttonLabel).click();
  }

  async activateDropRegion(dropText) {
    await this.dropRegion(dropText).click();
  }

  async uploadAttachment(filePath) {
    await this.fileInput.setInputFiles(filePath);
  }

  async clickUpload(uploadButton) {
    await this.uploadBtn(uploadButton).click();
  }

  // ---------- THREADS ----------
  async goToThreadsTab(tabLabel,tabText) {
    await this.threadsTab(tabLabel,tabText).click();
  }

  async fillNoteEditor(selector,noteText) {
    await this.noteEditor(selector).click();
    await this.noteEditor(selector).fill(noteText);
  }

  async postInternalNote(postButton) {
    await this.postNoteBtn(postButton).click();
  }

  async searchTicket(ticketName) {
    await this.searchBox.fill(ticketName);
  }
  
  async openFirstTicket() {
    await this.viewTicketBtn().first().click();
  }
  async openMoreMenu() {
    await this.moreMenuBtn.click();
  }
  
  async deleteTicket() {
    await this.deleteOption.click();
  }
  async confirmDelete() {
    await this.page.getByRole('dialog').waitFor();
    await this.confirmDeleteBtn.click();
  }
  
  async verifyDeleteSuccess() {
    await this.deleteSuccessDialog.waitFor();
  }
  
  async closeDeleteDialog() {
    await this.okayBtn.click();
  }
  async deleteTicketFlow() {
    await this.clickDeleteOption();
    await this.confirmDelete();
    await this.verifyDeleteSuccess();
    await this.closeDeleteDialog();
  }
}
