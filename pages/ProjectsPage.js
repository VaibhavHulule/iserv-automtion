import {test, expect} from '@playwright/test';
import { LoginPage } from "./LoginPage";
import { name } from '../playwright.config';
import {ProjectNameData} from '../test-data/QA/addProjectDescription.json';
import {ProjectDescriptionData} from '../test-data/QA/addProjectDescription.json';


exports.ProjectsPage =
class ProjectsPage {

    constructor(page){

        this.page = page;
        this.projectsMenuSidebar = "//p[normalize-space()='Projects']";
        this.projectsMenuHeader = "//h4[normalize-space()='Projects']";
        this.createProjectButton = "//button[normalize-space()='Create Project']";
        this.createNewProjectPopUpHeader = "//h3[normalize-space()='Create New Project']";
        this.moreButton = "//button[normalize-space()='More']";
        this.selectAllProjectsCheckbox = "input[name='select_all_rows']";
        this.selectFirstRowProject = "div[role='rowgroup'] div:nth-child(1) div:nth-child(4)";
        this.selectCustomerDd = "Select Customer";
        this.selectUserDd = "Select User";
        this.selectEquipmentDd = "Select Equipment";
        this.selectAccountableDd = "Select Accountable";
        this.selectAssigneeDd = "Select Assignee";
        this.selectDepartmentDd = "#mui-component-select-department";
        this.selectPriorityDd = "#mui-component-select-priority";
        this.selectServiceTypeDd = "#mui-component-select-service_type";
        this.subjectInputBox = `[name="subject"]`;
        this.descriptionInputBox = "//div[@class='jodit-wysiwyg']";
        this.attachmentLink = ".MuiBox-root.css-9st4ru";
        this.cancelButton = "//button[normalize-space()='Cancel']";
        this.submitProjectButton = "div[class='MuiBox-root css-1i27l4i'] button[type='button']";
        this.closeProjectButton = "//button[@aria-label='Close the Form']"; 
        this.firstRowExistingProject = "div[role='rowgroup'] div:nth-child(1) div:nth-child(4)";
        this.yesButtonPopUp = "//button[normalize-space()='Yes']";
    };

    async createNewProject(name, description){
        await this.page.locator(this.projectsMenuSidebar).click();
        await expect.soft(this.page.locator(this.projectsMenuHeader)).toBeVisible();
        await expect.soft(this.page.locator(this.projectsMenuHeader)).toContainText('Projects');
        await this.page.locator(this.createProjectButton).click();
        await this.page.getByPlaceholder(this.selectCustomerDd).fill('Acme');
        await this.page.getByRole('option', { name: 'Acme Corp' }).click();
        await this.page.getByPlaceholder(this.selectUserDd).fill('Alice');
        await this.page.getByRole('option', { name: 'Alice Smith'}).click();
        await this.page.getByPlaceholder(this.selectEquipmentDd).fill('Con');
        await this.page.getByRole('option', {name: 'Conveyor'}).click();
        await this.page.getByPlaceholder(this.selectAccountableDd).fill('John Doe');
        await this.page.getByRole('option', {name: 'John Doe'}).click();
        await this.page.getByPlaceholder(this.selectAssigneeDd).fill('John Doe');
        await this.page.getByRole('option', {name: 'John Doe'}).click();
        await this.page.locator(this.subjectInputBox).fill(name);
        await this.page.locator(this.descriptionInputBox).fill(description);
        await this.page.locator(this.cancelButton).click();
        await this.page.locator(this.yesButtonPopUp).click();
        await this.page.waitForTimeout(3000);
    };









}