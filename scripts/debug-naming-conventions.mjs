/**
 * Headed helper to reach System Settings → Naming Conventions and pause for inspection.
 * Use Playwright Inspector / DevTools to confirm tab names, row labels, and inputs,
 * then update test-data/QA/NamingConventionsData.json accordingly.
 *
 * Run: npm run entity:debug
 */
import { chromium } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { LoginPage } from '../pages/LoginPage.js';
import { SystemSettingsPage } from '../pages/SystemSettingsPage.js';
import namingData from '../test-data/QA/NamingConventionsData.json' with { type: 'json' };

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const username =
  process.env.ENTITY_SETUP_USERNAME ||
  process.env.SEUSERNAME ||
  process.env.ADMINUSERNAME;
const password = process.env.PASSWORD;

if (!process.env.URL || !username || !password) {
  console.error('Set URL, PASSWORD, and SEUSERNAME (or ADMINUSERNAME) in .env');
  process.exit(1);
}

const browser = await chromium.launch({
  channel: 'chrome',
  headless: false,
  slowMo: 300,
});

const page = await browser.newPage();
const login = new LoginPage(page);
const settings = new SystemSettingsPage(page);

console.log('\n--- Entity naming debug ---');
console.log('1. Logging in…');
await login.gotoLoginPage();
await login.loginSE(username, password);
await login.closeShepherdIfPresent();

console.log('2. Navigating using NamingConventionsData.json …');
console.log(JSON.stringify(namingData.navigation, null, 2));

try {
  await settings.navigateToNamingConventions(namingData.navigation);
  console.log('3. Navigation OK.\n');

  for (const key of Object.keys(namingData.fieldLabels)) {
    const names = await settings.readEntityNamesForKey(namingData, key);
    console.log(`   ${key}: singular="${names.singular}" plural="${names.plural}"`);
  }
  console.log('\n   Display Name column = singular (e.g. Case). Description often holds plural.');
} catch (err) {
  console.error('3. Failed:', err.message);
  console.error('   Tune tableColumns in test-data/QA/NamingConventionsData.json if column order differs.');
}

console.log('\nBrowser left open. Press Ctrl+C when done.\n');
await page.pause();

await browser.close();
