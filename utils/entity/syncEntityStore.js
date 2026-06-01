import { refreshEntityStoreFromCache } from './entityStore.js';
import { applyEntityNames } from './mergeEntitySources.js';
import { readEntityNamesFromApp } from './fetchEntityNames.js';

export { applyEntityNames } from './mergeEntitySources.js';

/**
 * Re-reads entity-cache.json (written by global setup) into the store.
 * Call at the start of a test so runtime entity() matches the latest cache.
 */
export function reloadEntityStoreFromCache() {
  return refreshEntityStoreFromCache();
}

/**
 * Reads naming conventions from an already logged-in page, merges overrides, updates cache + store.
 * @param {import('@playwright/test').Page} page
 */
export async function syncEntityNamesFromPage(page) {
  const fromSystem = await readEntityNamesFromApp(page);
  return applyEntityNames(fromSystem);
}
