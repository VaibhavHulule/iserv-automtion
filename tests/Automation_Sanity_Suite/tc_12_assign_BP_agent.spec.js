import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ServiceHubPage } from '../../pages/ServicehubPage';
import { BillingProfilesPage } from '../../pages/BillingProfilesPage';
import AssignmentData from '../../test-data/QA/BillingProfileData.json';

test('TC_12 Assign billing profile to agent', async ({ page }) => {
  const login = new LoginPage(page);
  const serviceHub = new ServiceHubPage(page);
  const billingProfiles = new BillingProfilesPage(page);

  const { billingProfileCode, agentName, assignmentDay, status, successButton } = AssignmentData.assignment;
  const username = process.env.SEUSERNAME;
  const password = process.env.PASSWORD;
  if (!username || !password) {
    throw new Error('SEUSERNAME and PASSWORD must be set in environment variables');
  }

  // Login workflow
  await login.gotoLoginPage();
  await login.loginSE(username, password);
  await serviceHub.goToServiceHub();
  await billingProfiles.gotoBillingProfiles();

  // Billing profile selection and action navigation
  await billingProfiles.openBillingProfile(billingProfileCode);
  await billingProfiles.gotoAssignmentActions();
  await billingProfiles.gotoAgentAssignmentTab();

  // Agent assignment form
  await billingProfiles.assignBillingProfileToAgent({
    agentName,
    assignmentDay,
    status
  });

  // Save and Confirm
  await billingProfiles.saveAgentAssignment();
  await billingProfiles.confirmAgentAssignment(successButton);
});
