import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const testsDir = path.join(root, 'tests');

const ENTITY_IMPORT = "import { entity } from '../../utils/entity/entity.js';";
const RESOLVE_IMPORT = "import { resolveTestData } from '../../utils/entity/resolveTestData.js';";

const DATA_IMPORTS = [
  { pattern: /import\s+(\w+)\s+from\s+['"]([^'"]*ticketData\.json)['"]\s*;?/gi, rawSuffix: 'Raw' },
  { pattern: /import\s+(\w+)\s+from\s+['"]([^'"]*TicketData\.json)['"]\s*;?/gi, rawSuffix: 'Raw' },
  { pattern: /import\s+(\w+)\s+from\s+['"]([^'"]*[Qq]uotesData\.json)['"]\s*;?/gi, rawSuffix: 'Raw' },
  { pattern: /import\s+(\w+)\s+from\s+['"]([^'"]*InvoiceData\.json)['"]\s*;?/gi, rawSuffix: 'Raw' },
  { pattern: /import\s+(\w+)\s+from\s+['"]([^'"]*[Ss]ervicereportData\.json)['"]\s*;?/gi, rawSuffix: 'Raw' },
  { pattern: /import\s+(\w+)\s+from\s+['"]([^'"]*DashboardData\.json)['"]\s*;?/gi, rawSuffix: 'Raw' },
];

const REPLACEMENTS = [
  [/ticketData\.\w+\.menuLabel/g, "entity('ticket')"],
  [/ticketData\.\w+\.menuText/g, "entity('ticket')"],
  [/ticketData\.\w+\.newTicketButton/g, "entity('ticket', 'newButton')"],
  [/quotesData\.\w+\.menuLabel/g, "entity('quote')"],
  [/quotesData\.\w+\.primaryQuotesMenu/g, "entity('quote')"],
  [/quotesData\.\w+\.addQuoteButton/g, "entity('quote', 'createButton')"],
  [/invoicesData\.\w+\.menuLabel/g, "entity('invoice')"],
  [/invoicesData\.\w+\.createInvoiceButton/g, "entity('invoice', 'createButton')"],
  [/serviceReportsData\.\w+\.menuLabel/g, "entity('serviceReport')"],
  [/serviceReportsData\.\w+\.createButton/g, "entity('serviceReport', 'createButton')"],
  [/notificationsData\.\w+\.menuLabel/g, 'notificationsData.notifications.menuLabel'],
];

function collectSpecFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectSpecFiles(full));
    else if (entry.name.endsWith('.spec.js') || entry.name.endsWith('PracticeCode.js')) out.push(full);
  }
  return out;
}

function ensureImports(content, needsEntity, needsResolve) {
  let updated = content;
  if (needsEntity && !updated.includes("from '../../utils/entity/entity.js'")) {
    const anchor = updated.match(/import\s+.*@playwright\/test['"]\s*;?\n/);
    if (anchor) {
      updated = updated.replace(anchor[0], `${anchor[0]}${ENTITY_IMPORT}\n`);
    }
  }
  if (needsResolve && !updated.includes('resolveTestData')) {
    const anchor = updated.match(/import\s+.*@playwright\/test['"]\s*;?\n/);
    if (anchor) {
      updated = updated.replace(anchor[0], `${anchor[0]}${RESOLVE_IMPORT}\n`);
    }
  }
  return updated;
}

function wrapDataImports(content) {
  let updated = content;
  const wrapped = new Set();

  for (const { pattern } of DATA_IMPORTS) {
    updated = updated.replace(pattern, (full, varName, jsonPath) => {
      if (wrapped.has(varName) || varName.endsWith('Raw')) return full;
      wrapped.add(varName);
      const rawName = `${varName}Raw`;
      return `import ${rawName} from '${jsonPath}';\nconst ${varName} = resolveTestData(${rawName});`;
    });
  }
  return { updated, wrapped: wrapped.size > 0 };
}

function migrateFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  const original = content;

  for (const [regex, replacement] of REPLACEMENTS) {
    content = content.replace(regex, replacement);
  }

  const { updated: withData, wrapped } = wrapDataImports(content);
  content = withData;

  const needsEntity = content.includes('entity(');
  content = ensureImports(content, needsEntity, wrapped);

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    return true;
  }
  return false;
}

const files = collectSpecFiles(testsDir);
let changed = 0;
for (const file of files) {
  if (migrateFile(file)) {
    changed++;
    console.log('Updated:', path.relative(root, file));
  }
}
console.log(`\nDone. ${changed} file(s) updated.`);
