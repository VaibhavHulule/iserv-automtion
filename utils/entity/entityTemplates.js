/**
 * Builds derived UI labels from singular/plural entity names.
 * @param {{ singular: string, plural: string }} names
 * @param {string} key
 */
export function buildEntityVariants(names, key) {
  const { singular, plural } = names;
  const variants = {
    singular,
    plural,
    newButton: `New ${singular}`,
    createButton: singular,
    selectCombobox: `Select ${singular}`,
    viewDetails: `View ${singular} Details`,
    myTicketsHeading: `My ${plural}`,
    myTicketsTab: `My ${plural.toLowerCase()}`,
    noItemsMessage: `No ${plural}`,
    statusLabel: `${singular} Status`,
    numberColumn: `${singular} Number`,
    groupByStatus: `${singular} Status`,
    timeAndMaterial: `Time & Material ${singular}`,
    fixedFeeAndMaterials: `Fixed Fee & Materials ${singular}`,
    editNameButton: `Edit ${singular} Name`,
    nameTextbox: `${singular} Name`,
    saveNameButton: `Save ${singular} Name`,
    deleteButton: `Delete ${singular}`,
    deleteDialog: `Delete ${singular}?`,
    selectPluralToBill: `Select ${plural} to Bill`,
    sendButton: `Send ${singular}`,
    invoiceForTicket: `${singular} For ${singular}`,
  };

  if (key === 'quote') {
    variants.createButton = singular;
    variants.sentSuccess = `The ${singular} has been sent successfully.`;
    variants.approvedSuccess = `${singular} has been Approved!`;
  }

  if (key === 'ticket') {
    variants.createdSuccess = `The ${singular} has been created successfully`;
    variants.statusUpdated = `${singular} Status updated to Closed`;
  }

  if (key === 'invoice') {
    variants.sendInvoice = `Send ${singular}`;
    variants.sentToCustomer = `${singular} Sent to the Customer`;
  }

  if (key === 'serviceReport') {
    variants.timeAndMaterial = `Time & Material ${singular}`;
  }

  return variants;
}

/**
 * Merges raw singular/plural pairs into a full store entry.
 */
export function normalizeEntityEntry(key, raw) {
  const singular = (raw?.singular ?? raw?.name ?? '').trim();
  const plural = (raw?.plural ?? raw?.pluralName ?? '').trim();
  if (!singular || !plural) {
    throw new Error(`Entity "${key}" requires singular and plural names`);
  }
  return {
    singular,
    plural,
    ...buildEntityVariants({ singular, plural }, key),
  };
}

/**
 * Normalizes a full store object from UI / env / defaults.
 * @param {Record<string, { singular?: string, plural?: string }>} raw
 */
export function normalizeEntityStore(raw) {
  const store = {};
  for (const [key, value] of Object.entries(raw)) {
    store[key] = normalizeEntityEntry(key, value);
  }
  return store;
}
