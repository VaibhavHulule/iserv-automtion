const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { ServiceHubPage } = require('../../pages/ServicehubPage');
const { AgentsPage } = require('../../pages/AgentsPage');
const AgentData = require('../../test-data/QA/AgentData.json');

test('TC_9 Create new agent', async ({ page }) => {
    const login = new LoginPage(page);
    const serviceHub = new ServiceHubPage(page);
    const agents = new AgentsPage(page);
    const agent = AgentData.NewAgent;

    // Secure, CI-friendly login
    const username = process.env.SEUSERNAME;
    const password = process.env.PASSWORD;
    if (!username || !password) {
        throw new Error('SEUSERNAME and PASSWORD must be set in environment variables');
    }

    await login.gotoLoginPage();
    await login.loginSE(username, password);

    await serviceHub.goToServiceHub();
    await agents.goToAgents();

    // Fill and submit agent form using .json data
    await agents.addAgent(agent);

    await agents.waitForSuccess();
    await expect(agents.getSuccessMessageLocator()).toContainText(agent.successMessage);
    await agents.closeSuccessPopup(agent.okButton);
});
