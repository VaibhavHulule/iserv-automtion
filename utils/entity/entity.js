import { ENTITY_KEYS } from './entityKeys.js';
import { getEntityStore } from './entityStore.js';

/**
 * Returns a configurable entity label from the shared store.
 *
 * @param {'ticket'|'quote'|'invoice'|'serviceReport'} key
 * @param {string} [variant='plural'] - plural (default/menu), singular, newButton, createButton, selectCombobox, etc.
 * @returns {string}
 *
 * @example
 * entity('ticket')           // "Projects" or "Tickets"
 * entity('ticket', 'singular')
 * entity('ticket', 'newButton')
 * entity('quote', 'timeAndMaterial')
 */
export function entity(key, variant = 'plural') {
  const store = getEntityStore();
  const entry = store[key];
  if (!entry) {
    throw new Error(
      `Unknown entity key "${key}". Expected one of: ${Object.values(ENTITY_KEYS).join(', ')}`,
    );
  }
  if (variant === 'plural' || variant === 'default') {
    return entry.plural;
  }
  if (entry[variant] !== undefined) {
    return entry[variant];
  }
  throw new Error(
    `Unknown variant "${variant}" for entity "${key}". Available: ${Object.keys(entry).join(', ')}`,
  );
}

/**
 * Replaces {{ticket.plural}} / {{quote.singular}} placeholders in a string.
 * @param {string} template
 * @returns {string}
 */
export function entityInterpolate(template) {
  if (typeof template !== 'string' || !template.includes('{{')) {
    return template;
  }
  const store = getEntityStore();
  return template.replace(
    /\{\{\s*([a-zA-Z]+)\.([a-zA-Z]+)\s*\}\}/g,
    (_, entityKey, variant) => {
      const entry = store[entityKey];
      if (!entry) {
        throw new Error(`Unknown entity in template: ${entityKey}`);
      }
      const value = variant === 'plural' || variant === 'default' ? entry.plural : entry[variant];
      if (value === undefined) {
        throw new Error(`Unknown variant "${variant}" for entity "${entityKey}" in template`);
      }
      return value;
    },
  );
}

export { ENTITY_KEYS } from './entityKeys.js';
export { getEntityStore, initEntityStoreFromCache } from './entityStore.js';
export { entityInterpolate as entityPhrase };
