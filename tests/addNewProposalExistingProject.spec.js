import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProjectsPage } from "../pages/ProjectsPage";
import { ProposalPage } from '../pages/ProposalsPage';

test('Verify login with valid admin username and password', async({page})=>{

    const login = new LoginPage(page)

    await login.gotoLoginPage();
    await login.loginSE(process.env.SEUSERNAME,process.env.PASSWORD);
    await page.waitForTimeout(5000);

   // const proposal = new ProposalPage(page)

    // await proposal.addNewProposal();



});

test('UnSuccessful login', async({page})=>{

    const login = new LoginPage(page)

    await login.gotoLoginPage();
    await login.loginSE(process.env.invalidSEUSERNAME,process.env.invalidPASSWORD);

    await page.waitForTimeout(5000);

   // const proposal = new ProposalPage(page)

    // await proposal.addNewProposal();



});


