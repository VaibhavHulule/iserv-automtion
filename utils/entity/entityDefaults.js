import { ENTITY_KEYS } from './entityKeys.js';

/** Default iServ naming when cache / UI fetch is unavailable. */
export const DEFAULT_ENTITIES = Object.freeze({
  [ENTITY_KEYS.ticket]: {
    singular: 'Ticket',
    plural: 'Tickets',
  },
  [ENTITY_KEYS.quote]: {
    singular: 'Quote',
    plural: 'Quotes',
  },
  [ENTITY_KEYS.invoice]: {
    singular: 'Invoice',
    plural: 'Invoices',
  },
  [ENTITY_KEYS.serviceReport]: {
    singular: 'Service Report',
    plural: 'Service Reports',
  },
});
