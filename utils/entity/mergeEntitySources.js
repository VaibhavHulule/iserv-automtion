import namingData from '../../test-data/QA/NamingConventionsData.json' with { type: 'json' };
import { ENTITY_KEY_LIST } from './entityKeys.js';
import { DEFAULT_ENTITIES } from './entityDefaults.js';
import { saveEntityCache } from './entityStore.js';

/**
 * Builds the entity map used in tests: system settings first, then optional test-data overrides.
 * Overrides apply only when test data explicitly sets singular and/or plural for that key.
 *
 * @param {Record<string, { singular?: string, plural?: string }>} fromSystem
 * @param {Record<string, { singular?: string, plural?: string }>} [overrides]
 * @returns {Record<string, { singular: string, plural: string }>}
 */
export function mergeEntitySources(fromSystem, overrides = {}) {
  const merged = {};

  for (const key of ENTITY_KEY_LIST) {
    const system = fromSystem?.[key] ?? {};
    const override = overrides?.[key] ?? {};

    merged[key] = {
      singular: (
        override.singular ??
        system.singular ??
        DEFAULT_ENTITIES[key].singular
      ).trim(),
      plural: (
        override.plural ??
        system.plural ??
        DEFAULT_ENTITIES[key].plural
      ).trim(),
    };
  }

  return merged;
}

/**
 * Merges system settings with test-data overrides, writes entity-cache.json, updates store.
 * @param {Record<string, { singular?: string, plural?: string }>} fromSystem
 */
export function applyEntityNames(fromSystem) {
  const merged = mergeEntitySources(fromSystem, namingData.entityOverrides ?? {});
  saveEntityCache(merged);
  return merged;
}
