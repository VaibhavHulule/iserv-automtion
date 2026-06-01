import { entityInterpolate } from './entity.js';

/**
 * Deep-clones test data and resolves {{entity.variant}} placeholders in all strings.
 * @template T
 * @param {T} data
 * @returns {T}
 */
export function resolveTestData(data) {
  return /** @type {T} */ (walkValue(data));
}

function walkValue(value) {
  if (typeof value === 'string') {
    return entityInterpolate(value);
  }
  if (Array.isArray(value)) {
    return value.map(walkValue);
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [key, child] of Object.entries(value)) {
      out[key] = walkValue(child);
    }
    return out;
  }
  return value;
}
