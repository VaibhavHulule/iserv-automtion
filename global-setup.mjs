import { fetchAndCacheEntityNames } from './utils/entity/fetchEntityNames.js';
import { refreshEntityStoreFromCache } from './utils/entity/entityStore.js';

/**
 * Before any test: read Naming Conventions from System Settings, merge test-data overrides,
 * write entity-cache.json, and load the entity store for workers.
 */
export default async function globalSetup() {
  await fetchAndCacheEntityNames();
  refreshEntityStoreFromCache();
}
