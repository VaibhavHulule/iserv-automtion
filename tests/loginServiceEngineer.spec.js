import {test, expect} from '@playwright/test'

test('Login to the application as service engineer', async ({page})=>{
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
    await projects.click();

    // assertion on projectes to be visible
    await expect(page.locator(`//h4[normalize-space()='Projects']`)).toBeVisible();

    // create new project
    const newProjectBtn = await page.locator(`//button[normalize-space()='Create Project']`);
    await newProjectBtn.click(); 

    // select customer dropdown 
    const customerInput = page.getByPlaceholder('Select Customer');
    //const customerInput = await page.getByRole('combobox', { name: /select customer/i });
    //await customerInput.click();
    await customerInput.fill('Acme');
    // select acme corp as customer
    await page.getByRole('option', { name: 'Acme Corp' }).click();
    // assert acme corp is selected 
    await expect(customerInput).toHaveValue('Acme Corp');


    // select user
    const userInput = page.getByPlaceholder('Select User');
    //const userInput = await page.getByRole('combobox', { name: /select user/i });
    await userInput.click();
    await userInput.fill('Alice');
    // select Alice Smith user
    await page.locator('[role="listbox"] li:has-text("Alice Smith")').first().click();
    // assert on the selected one
    await expect(userInput).toHaveValue(/Alice Smith/);

    // select equipment
    const equipmentInput = page.getByPlaceholder('Select Equipment');
    //const equipmentInput =  await page.locator('[placeholder="Select Equipment"]');
    await equipmentInput.click();
    await equipmentInput.fill('Conve');
    await page.getByRole('option', { name: 'Conveyor' }).click();

    //Select Accountable 
    const accountableInput = page.getByPlaceholder('Select Accountable');
    //const accountableInput =  await page.locator('[placeholder="Select Accountable"]');
    await accountableInput.click();
    await accountableInput.fill('John');
    await page.getByRole('option', { name: 'John Doe' }).click();

    //Select Assignee
    const assigneeInput = page.getByPlaceholder('Select Assignee');
    //const assigneeInput = await page.locator('[placeholder="Select Assignee"]');
    await assigneeInput.fill('John');
    await page.getByRole('option', { name: 'John Doe' }).click();
   
    //select subject input
    const subjectInout = await page.locator(`[name="subject"]`);
    await subjectInout.fill('Automation script subject');

    //select Description input
    const descriptionInput = await page.locator(`.jodit-wysiwyg`);
    await descriptionInput.fill(' Automation script description');

    // create project button
    const createProjectBtn = await page.locator(`//div[@class='MuiBox-root css-1i27l4i']//button[@type='button'][normalize-space()='Create Project']`);
    createProjectBtn.click();

    //assert on the project creation
    const projectName = await page.locator(`.MuiTypography-root.MuiTypography-subtitle1.css-jpun4a`);
    await expect(projectName).toContainText('Automation script subject');

    /*

    // delete the project 

    // 3dot selector
    const optionBtn = await page.locator(`button[aria-label='More Menu']`);
    optionBtn.click();

    // delete option 

    const deleteOpt = await page.locator(`.MuiTypography-root.MuiTypography-body1.MuiListItemText-primary.css-3cc78a`);
    deleteOpt.click();

    */


















    await page.waitForTimeout(5000);
})