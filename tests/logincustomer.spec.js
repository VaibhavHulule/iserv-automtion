import {test, expect} from '@playwright/test'

test('Login to the application as customer user', async ({page})=>{
    await page.goto('http://44.213.176.147:3004/login');

    // username field
    const username = await page.getByRole('textbox', { name: 'Email / Username' });
    await username.fill('alice');

    // password field
    const password = page.getByRole('textbox', { name: 'Password' });
    await password.fill('123456');

    //login button 
    const loginBtn = await page.locator(`//button[normalize-space()='Login']`);
    await loginBtn.click();

    // select projects menu
    const projectsmenu = await page.getByLabel('Projects');
    await projectsmenu.click();


    // select first project
    // const firstRowJob = await page.getByRole('gridcell', { name: 'Automation script subject' });
    // await firstRowJob.click(); 

    // find the first row of the project and click 
    const projectRows = page.locator(`[role="rowgroup"] [role="row"]:first-of-type div:nth-child(3)`);
    await projectRows.click();

    // navigate to proposals page
    const proposalMenu = await page.getByLabel('Proposals');
    await proposalMenu.click();

    // click on the first row
    //await page.locator(`getByRole('button', { name: 'Sort' })`).click();

    /*
    // css of the all the rows 
    await page.locator(`button[title='Go to next page'] svg`).click();
    const allRows = await page.locator(`.MuiDataGrid-virtualScrollerRenderZone.css-1vouojk [role="row"]`);
    await allRows.first().click(); 
    */
    
    // click on the first row of the proposal
    const proposalCells = page.locator('[role="rowgroup"] [role="row"]').first().locator(`div:nth-child(3) span:nth-child(2)`).click();





    // const firstRowProposal = await page.getByRole('gridcell', { name: '0725400003' }).nth(1);
    // await firstRowProposal.click();

    // locate the signature box and approve
    await page.locator('canvas').click({
      position: {
        x: 49,
        y: 41
      }
    });

    // approve the proposal 
    const proposalApproveBtn =   await page.getByRole('button', { name: 'Approve' })
    await proposalApproveBtn.click();

    // assert on the approval text
    await expect(page.getByRole('alert')).toContainText('Quote Approved!');


    await page.waitForTimeout(5000);
});
