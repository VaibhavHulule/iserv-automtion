import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DEFAULT_ENTITIES } from './entityDefaults.js';
import { ENTITY_KEY_LIST } from './entityKeys.js';
import { normalizeEntityStore } from './entityTemplates.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ENTITY_CACHE_FILE = path.resolve(__dirname, '../../entity-cache.json');

/** @type {Record<string, import('./entityTemplates.js').buildEntityVariants extends Function ? never : object> | null} */
let entityStore = null;

function rawDefaults() {
  return Object.fromEntries(
    ENTITY_KEY_LIST.map((key) => [
      key,
      { singular: DEFAULT_ENTITIES[key].singular, plural: DEFAULT_ENTITIES[key].plural },
    ]),
  );
}

export function getEntityStore() {
  if (!entityStore) {
    initEntityStoreFromCache();
  }
  return entityStore;
}

export function setEntityStore(store) {
  entityStore = store;
}

export function initEntityStoreFromCache() {
  if (process.env.ENTITY_NAMES_JSON) {
    try {
      const parsed = JSON.parse(process.env.ENTITY_NAMES_JSON);
      entityStore = normalizeEntityStore(parsed);
      return entityStore;
    } catch (error) {
      console.warn('Invalid ENTITY_NAMES_JSON, falling back to cache/defaults:', error.message);
    }
  }

  if (fs.existsSync(ENTITY_CACHE_FILE)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(ENTITY_CACHE_FILE, 'utf8'));
      entityStore = normalizeEntityStore(parsed);
      return entityStore;
    } catch (error) {
      console.warn('Failed to read entity-cache.json:', error.message);
    }
  }

  entityStore = normalizeEntityStore(rawDefaults());
  return entityStore;
}

export function saveEntityCache(rawPairs) {
  const dir = path.dirname(ENTITY_CACHE_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(ENTITY_CACHE_FILE, JSON.stringify(rawPairs, null, 2), 'utf8');
  setEntityStore(normalizeEntityStore(rawPairs));
}

export function resetEntityStore() {
  entityStore = null;
}

/** Clears in-memory store and reloads from entity-cache.json (after global setup). */
export function refreshEntityStoreFromCache() {
  resetEntityStore();
  return initEntityStoreFromCache();
}
