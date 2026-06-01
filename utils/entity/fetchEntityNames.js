import { chromium } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { LoginPage } from '../../pages/LoginPage.js';
import { SystemSettingsPage } from '../../pages/SystemSettingsPage.js';
import namingData from '../../test-data/QA/NamingConventionsData.json' with { type: 'json' };
import { ENTITY_KEY_LIST } from './entityKeys.js';
import { DEFAULT_ENTITIES } from './entityDefaults.js';
import { applyEntityNames } from './mergeEntitySources.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

/**
 * Reads entity singular/plural names from System Settings > Naming Conventions.
 * @param {import('@playwright/test').Page} page
 * @returns {Promise<Record<string, { singular: string, plural: string }>>}
 */
export async function readEntityNamesFromApp(page) {
  const settings = new SystemSettingsPage(page);

  await settings.navigateToNamingConventions(namingData.navigation);

  const result = {};
  for (const key of ENTITY_KEY_LIST) {
    try {
      result[key] = await settings.readEntityNamesForKey(namingData, key);
    } catch (error) {
      // Do not fail globalSetup if one row cannot be read; use defaults for that entity.
      console.warn(
        `Entity discovery: failed to read "${key}" naming conventions; falling back to defaults. Reason: ${error.message}`,
      );
      result[key] = {
        singular: DEFAULT_ENTITIES[key].singular,
        plural: DEFAULT_ENTITIES[key].plural,
      };
    }
  }
  return result;
}

function resolveSetupCredentials() {
  const username =
    process.env.ENTITY_SETUP_USERNAME ||
    process.env.SEUSERNAME ||
    process.env.ADMINUSERNAME;
  const password = process.env.PASSWORD;
  if (!process.env.URL) {
    throw new Error('URL is required in .env for entity name discovery');
  }
  if (!username || !password) {
    throw new Error(
      'ENTITY_SETUP_USERNAME (or SEUSERNAME / ADMINUSERNAME) and PASSWORD are required in .env',
    );
  }
  return { username, password };
}

/**
 * Launches browser, logs in, reads naming conventions, writes entity-cache.json.
 */
export async function fetchAndCacheEntityNames() {
  if (process.env.SKIP_ENTITY_FETCH === '1') {
    console.log('SKIP_ENTITY_FETCH=1 — skipping entity discovery');
    return null;
  }

  if (process.env.ENTITY_NAMES_JSON) {
    const parsed = JSON.parse(process.env.ENTITY_NAMES_JSON);
    const merged = applyEntityNames(parsed);
    console.log('Entity names loaded from ENTITY_NAMES_JSON');
    return merged;
  }

  const { username, password } = resolveSetupCredentials();
  const browser = await chromium.launch({
    channel: 'chrome',
    headless: process.env.ENTITY_FETCH_HEADLESS !== 'false',
  });

  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    const login = new LoginPage(page);

    await login.gotoLoginPage();
    await login.loginSE(username, password);
    await login.closeShepherdIfPresent();

    const raw = await readEntityNamesFromApp(page);
    const merged = applyEntityNames(raw);
    console.log('Entity names cached from Naming Conventions (system + test-data overrides):');
    console.log(JSON.stringify(merged, null, 2));
    return merged;
  } catch (error) {
    console.error(
      'Entity discovery from UI failed. Tests will use DEFAULT names (Ticket, Quote, …) unless you set ENTITY_NAMES_JSON.',
    );
    console.error('Reason:', error.message);
    console.error(
      'Fix: run "npm run entity:debug" (headed), update test-data/QA/NamingConventionsData.json, then npm run entity:fetch',
    );
    const fallback = Object.fromEntries(
      ENTITY_KEY_LIST.map((key) => [
        key,
        {
          singular: DEFAULT_ENTITIES[key].singular,
          plural: DEFAULT_ENTITIES[key].plural,
        },
      ]),
    );
    return applyEntityNames(fallback);
  } finally {
    await browser.close();
  }
}
