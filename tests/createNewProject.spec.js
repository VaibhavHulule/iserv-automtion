import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProjectsPage } from "../pages/ProjectsPage";
import { ProjectNameData } from '../test-data/QA/addProjectName.json';
import { ProjectDescriptionData } from '../test-data/QA/addProjectDescription.json';

// Pair project names and descriptions by project number
const projectPairs = [];
const nameKeys = Object.keys(ProjectNameData);
const descriptionKeys = Object.keys(ProjectDescriptionData);

// Find the number of projects by the number of name keys (assuming both have the same count and order)
const numProjects = Math.min(nameKeys.length, descriptionKeys.length);

for (let i = 1; i <= numProjects; i++) {
  const name = ProjectNameData[`project${i}Name`];
  const description = ProjectDescriptionData[`project${i}Description`];
  if (name && description) {
    projectPairs.push({ name, description });
  }
}

for (const { name, description } of projectPairs) {
  test(`Login as SE and create New Project: ${name}`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.loginSE(process.env.SEUSERNAME, process.env.PASSWORD);
    await page.waitForTimeout(5000);

    const project = new ProjectsPage(page);
    await project.createNewProject(name, description);
  });
}