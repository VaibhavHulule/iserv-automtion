import {test, expect} from '@playwright/test'
import { it } from 'node:test';

test('Add new Proposal In Existing Project', async ({page})=>{
    await page.goto('http://44.213.176.147:3004/login');
    // click on I am Service Engineer / Manager - Login Here
    const loginLink = await page.locator("//a[normalize-space()='Login Here']");
    await loginLink.click();

    //Email / username field 
    const username = await page.locator('#«r2»');
    await username.fill('johndoe');

    //password field
    const password = await page.locator('#«r3»')
    await password.fill('123456');

    //login button
    const loginBtn = await page.locator("//button[normalize-space()='Login']")
    await loginBtn.click();

    // projects 
    const projects = await page.locator(`//p[normalize-space()='Projects']`)
    await projects.click();s

    // assert that we are in the projects page
    await expect.soft(page.locator(`//h4[normalize-space()='Projects']`)).toBeVisible();
    await expect.soft(page.locator('h4')).toContainText('Projects');

    // open already created project

    const firstRowProject = await page.locator(`div[role='rowgroup'] div:nth-child(1) div:nth-child(4)`);
    // first row alternate locator (use when above one is not working)
    // await page.getByRole('gridcell', { name: 'Automation script subject' }).first().click();
    await firstRowProject.click();
    await page.waitForTimeout(2000);

    // navigate to proposal 
    await page.waitForTimeout(2000);
    const proposalMenu = await page.locator(`//p[normalize-space()='Proposals']`);
    await proposalMenu.click();
    // assert that we are in the proposals menu
    //await expect.soft(page.locator('#root')).toContainText('Proposals');
   

    // add new proposal 
    //proposal button
    //const proposalBtn = await page.getByRole('button', { name: 'Proposal' }).click();
    await page.getByRole('button', { name: 'Proposal' }).click();
    // alernate locator for the proposal button use when above one not working
    // await page.locator(`//button[text()="Proposal"]`);
    
    //await proposalBtn.click();
    // assert on we are on Add new proposal sidebar menu
    await expect.soft(page.locator('h3')).toContainText('Add new Proposal');


    // description field of the proposal 
    const proposalDescriptionInput = await page.getByRole('textbox');
    await proposalDescriptionInput.fill('This add new proposal description is through automation script');

    // next button
    const nextBtn = await page.locator(`//button[text()="Next"]`);
    // aletrnate playwright locator for the next button to be used when above one is not working
    //await page.getByRole('button', { name: 'Next' })
    await nextBtn.click();

    // add item
    const addItemBtn = await page.locator(`//button[text()="Item"]`);
    // aletrnate playwright locator for the item button to be used when above one is not working
    // await page.getByRole('button', { name: 'Item' })
    await addItemBtn.click();

    //add labour from dropdown
    const addLabour = await page.locator(`//span[text()="Add Labor"]`);
    // aletrnate playwright locator for the Add labour dd button to be used when above one is not working
    //await page.getByRole('menuitem', { name: 'Add Labor' })
    await addLabour.click();
    await page.waitForTimeout(1000);
    // assert that we are on the add labour for the item pop up
    await expect.soft(page.locator('body')).toContainText('Add new Project Item');


    // select labour item 
    const labourItem = await page.locator(`#mui-component-select-item`);
    // aletrnate playwright locator for the select item dd button to be used when above one is not working
    // await page.getByRole('combobox', { name: 'Select Item' })
    await labourItem.click();
    await page.getByRole('option', { name: 'Technician Visit' }).click();

    //Enter qty(hr) 
    const qtyHrInput = await page.getByRole('spinbutton');
    await qtyHrInput.fill('80');

    
    // Save project item 
    const saveItemBtn = await page.locator(`//button[normalize-space()='Save']`);
    // aletrnate playwright locator for the save button to be used when above one is not working
    //await page.getByRole('button', { name: 'Save', exact: true })
    await saveItemBtn.click();

    // save and send proposal
    const saveAndSendBtn = page.locator(`//button[normalize-space()='Save & Send']`);
    // aletrnate playwright locator for the Save & Send button to be used when above one is not working
    //await page.getByRole('button', { name: 'Save & Send' })
    await saveAndSendBtn.click();

    // Add timelog to the proposal, click on the job from sidebar menu
    const jobsMenu = await page.getByLabel('Jobs');
    // aletrnate playwright locator for theJobs menu to be used when above one is not working
    //await page.getByRole('button', { name: 'Job' });
    await jobsMenu.click();
    // assert that we are in the jobs page
    await expect.soft(page.locator('#root')).toContainText('Jobs');

    // add new job to the proposal 
    const addNewJobBtn =  await page.getByRole('button', { name: 'Job' });
    // aletrnate playwright locator for theJobs menu to be used when above one is not working
    //await page.getByRole('button', { name: 'Job' });
    await addNewJobBtn.click();
    // assert that we are on create new job pop up
    await expect.soft(page.locator('h3')).toContainText('Create New Job');   

    // add Item to the new job
    const addItemmBtn = await page.getByRole('button', { name: 'Item' });
    await addItemmBtn.click();

    // add work log item in the new job for the proposal 
    await page.getByRole('checkbox', { name: 'Show All Items' }).check();
    //await page.locator('div').filter({ hasText: /^Select Item$/ });
    await page.getByRole('combobox', { name: 'Select Item' }).click();
    await page.getByRole('option', { name: 'Technician Visit' }).click();

    // add hours for the new job 
    await page.getByRole('spinbutton').click();
    await page.getByRole('spinbutton').fill('4');

    // add description for the new job  
    await page.getByRole('textbox').fill('time');
    // aletrnate playwright locator for Description input field to be used when above one is not working
    //await page.locator('.MuiInputBase-root.MuiOutlinedInput-root.MuiInputBase-colorPrimary.MuiInputBase-fullWidth.MuiInputBase-formControl.MuiInputBase-sizeSmall.MuiInputBase-multiline').click();
    await page.getByRole('textbox').fill('time ');

    // save work log items in new job
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForTimeout(1000);
    // assert that we have created new job successfully
    await expect.soft(page.getByRole('alert')).toContainText('Job Created successfully!');
    
    // add work log to the job
    await page.getByRole('button', { name: 'Work Log' }).click();
    // assert that we are on add work log pop up
    //await expect.soft(page.locator('h3')).toContainText('Add Work Log');

    // select item in work log  
    await page.getByRole('checkbox', { name: 'Show All Items' }).check();
    await page.getByRole('combobox', { name: 'Select Item' }).click();
    
    // aletrnate playwright locator for select item dd to be used when above one is not working
    //await page.locator('div').filter({ hasText: /^Select Item$/ }).click();
    await page.getByRole('option', { name: 'Technician Visit' }).click();
    //await page.getByRole('option', { name: 'Technician Visit' }).getByRole('paragraph').click();
    await page.getByRole('spinbutton').fill('40');
    await page.getByRole('textbox').fill('Actual time');

    // save button 
    const saveWorkLogBtn = await page.getByRole('button', { name: 'Save', exact: true });
    // aletrnate playwright locator for save button to be used when above one is not working
    //await page.getByRole('button', { name: 'Save' })
    await saveWorkLogBtn.click();
    // assert that we have added work log successfully
    //await expect.soft(page.getByRole('alert')).toContainText('Job Created successfully!');

    // submit report
    await page.getByRole('button', { name: 'Submit Report' }).click();
    // assert that we are on the review pop up
    //await page.waitForTimeout(2000);
    await expect.soft(page.locator('body')).toContainText('Job Details');
    await expect.soft(page.locator('#print-section')).toContainText('INPROGRESS');

    // sign in the canvas
    await page.locator('canvas').click({
    position: {
      x: 90,
      y: 34
        }
    });

    // save and send button for final submission
    await page.getByRole('button', { name: 'Save & Send' }).click();

    // assert that we have successfully submitted proposal and its pending for approval
    await page.waitForTimeout(3000);
    await expect.soft(page.getByRole('alert')).toContainText('Sent For Approval');


    //await page.waitForTimeout(5000);
});