import { test, expect } from '@playwright/test';
import { LoginPage } from "./LoginPage";

exports.ProposalPage =
class ProposalPage {

    constructor(page) {
        this.page = page;

        // Row & Navigation Locators
        this.firstRowExistingProject = "div[role='rowgroup'] div:nth-child(1) div:nth-child(4)";
        this.proposalsPageHeader = "//h6[normalize-space()='Proposals']";
        this.createNewProposal = "//button[normalize-space()='Proposal']";
        this.addNewProposalPopupHeader = "//h3[normalize-space()='Add new Proposal']";

        // Add Proposal Popup Controls
        this.nextButtonAddProposalPopup = `//button[text()="Next"]`;
        this.addItemButtonAddProposalPopup = `//button[text()="Item"]`;
        this.selectLabourFromItemDd = `//span[text()="Add Labor"]`;

        // Add Project Item
        this.addProjectItemPopupHeader = `//h3[normalize-space()='Add new Project Item']`;
        this.selectSubItemDd = `//div[@id='mui-component-select-item']`;
        this.selectSubItemFromItemDd = `//li[normalize-space()='Technician Visit']`;
        this.ItemQtyInput = `spinbutton`;
        this.saveButtonProjectItemPopup = `//button[normalize-space()='Save']`;

        // Final Save & Send
        this.saveAndSendButtonAddNewProposalPopup = `//button[normalize-space()='Save & Send']`;

        // Delete Proposal
        this.deleteFirstProposalButton = `div[role='rowgroup'] div:nth-child(1) div:nth-child(9) button:nth-child(2)`;
        this.yesDeleteButtonDeletePopup = `//button[normalize-space()='Yes, Delete']`;
        this.successDeleteMessageBanner = `.MuiAlert-message.css-127h8j3`;
    }

    // ------------------------------
    // ADD NEW PROPOSAL
    // ------------------------------
    async addNewProposal() {

        // Open an existing project row
        await this.page.locator(this.firstRowExistingProject).click();

        // Ensure Proposals page is open
        await expect.soft(this.page.locator(this.proposalsPageHeader))
            .toContainText('Proposals');

        // Click "Proposal" button to create new one
        await this.page.locator(this.createNewProposal).click();
        await expect.soft(this.page.locator(this.addNewProposalPopupHeader))
            .toContainText('Add new Proposal');

        // Go to next step
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.nextButtonAddProposalPopup).click();

        // Add item
        await this.page.locator(this.addItemButtonAddProposalPopup).click();
        await this.page.locator(this.selectLabourFromItemDd).click();

        // Ensure "Add new Project Item" popup is visible
        await expect.soft(this.page.locator(this.addProjectItemPopupHeader))
            .toContainText('Add new Project Item');

        // Select sub-item
        await this.page.locator(this.selectSubItemDd).click();
        await this.page.locator(this.selectSubItemFromItemDd).click();

        // Fill quantity
        await this.page.getByRole(this.ItemQtyInput).fill('4');

        // Save item
        await this.page.locator(this.saveButtonProjectItemPopup).click();

        // Final submit: Save & Send
        await this.page.locator(this.saveAndSendButtonAddNewProposalPopup).click();

        await this.page.waitForTimeout(3000);
    }

    // ------------------------------
    // DELETE PROPOSAL
    // ------------------------------
    async deleteProposal() {

        // Open existing project row
        await this.page.locator(this.firstRowExistingProject).click();

        // Validate page
        await expect.soft(this.page.locator(this.proposalsPageHeader))
            .toContainText('Proposals');

        // Click delete icon on first row
        await this.page.locator(this.deleteFirstProposalButton).click();

        // Confirm deletion
        await this.page.locator(this.yesDeleteButtonDeletePopup).click();

        // Validate banner message like "Q123"
        await expect.soft(this.page.locator(this.successDeleteMessageBanner))
            .toContainText(/Q\d+/);
    }
}
