import {test, expect} from '@playwright/test';
import { LoginPage } from "./LoginPage";

exports.ProposalPage =
class ProposalPage {

    constructor(page) {

        this.page = page;
        this.firstRowExistingProject = "div[role='rowgroup'] div:nth-child(1) div:nth-child(4)";
        this.proposalMenuSidebar = "//p[normalize-space()='Proposals']";
        this.createNewProposal = "//button[normalize-space()='Proposal']";
        this.proposalsPageHeader = "//h6[normalize-space()='Proposals']";
        this.addNewProposalPopupHeader = "//h3[normalize-space()='Add new Proposal']";
        this.nextButtonAddProposalPopup = `//button[text()="Next"]`;
        this.cancelButtonAddProposalPopup = `//button[text()="Cancel"]`;
        this.closePopup = `//button[@aria-label='Close the Form']`;
        this.addItemButtonAddProposalPopup = `//button[text()="Item"]`;
        this.selectLabourFromItemDd = `//span[text()="Add Labor"]`;
        this.addProjectItemPopupHeader = `//h3[normalize-space()='Add new Project Item']`;
        this.selectSubItemDd = `//div[@id='mui-component-select-item']`;
        this.selectSubItemFromItemDd = `//li[normalize-space()='Technician Visit']`;
        this.ItemQtyInput = `spinbutton`;
        this.saveButtonProjectItemPopup = `//button[normalize-space()='Save']`;
        this.saveAndNewButtonProjectItemPopup = `//button[normalize-space()='Save & New']`;
        this.saveAndSendButtonAddNewProposalPopup = `//button[normalize-space()='Save & Send']`;
        this.deleteProposalButtonList = `div[role='rowgroup'] div:nth-child(1) div:nth-child(9) button:nth-child(2)`;
        this.deleteFirstProposalButton = `div[role='rowgroup'] div:nth-child(1) div:nth-child(9) button:nth-child(2)`;
        this.yesDeleteButtonDeletePopup = `//button[normalize-space()='Yes, Delete']`;
        this.successDeleteMessageBanner = `.MuiAlert-message.css-127h8j3`;


        
    }

    async addNewProposal() {

        await this.page.locator(this.firstRowExistingProject).click();
        await expect.soft(this.page.locator(this.proposalsPageHeader)).toContainText('Proposals');
        await this.page.locator(this.createNewProposal).click();
        await expect.soft(this.page.locator(this.addNewProposalPopupHeader)).toContainText('Add new Proposal');
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.nextButtonAddProposalPopup).click();
        await this.page.locator(this.addItemButtonAddProposalPopup).click();
        await this.page.locator(this.selectLabourFromItemDd).click();
        await expect.soft(this.page.locator(this.addProjectItemPopupHeader)).toContainText('Add new Project Item');
        await this.page.locator(this.selectSubItemDd).click();
        await this.page.locator(this.selectSubItemFromItemDd).click();
        await this.page.getByRole(this.ItemQtyInput).fill('4');
        await this.page.locator(this.saveButtonProjectItemPopup).click();
        await this.page.locator(this.saveAndSendButtonAddNewProposalPopup).click();
    

        await this.page.waitForTimeout(3000);
    };

    async deleteProposal() {

        await this.page.locator(this.firstRowExistingProject).click();
        await expect.soft(this.page.locator(this.proposalsPageHeader)).toContainText('Proposals');
        await this.page.locator(this.deleteFirstProposalButton).click();
        await this.page.locator(this.yesDeleteButtonDeletePopup).click();
        //await expect.soft(this.page.locator(this.successDeleteMessageBanner)).toHaveText(/proposal q\d+/i);
        await expect.soft(this.page.locator(this.successDeleteMessageBanner)).toContainText(/Q\d+/);
        




    }













}