import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const testsDir = path.resolve(__dirname, '../tests');

const ENTITY_IMPORT = "import { entity } from '../../utils/entity/entity.js';";
const RESOLVE_IMPORT = "import { resolveTestData } from '../../utils/entity/resolveTestData.js';";

function collectSpecFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectSpecFiles(full));
    else if (entry.name.endsWith('.spec.js') || entry.name === 'PracticeCode.js') out.push(full);
  }
  return out;
}

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  const original = content;

  content = content.replace(/;assert\s*\{\s*type:\s*["']json["']\s*\}\s*;/g, ';');
  content = content.replace(
    /await\s+ticket\.openTicketsMenu\(\s*entity\('ticket'\),\s*entity\('ticket'\)\s*\)/g,
    "await ticket.openTicketsMenu()",
  );
  content = content.replace(
    /await\s+ticket\.openTicketsMenu\(\s*entity\('ticket'\)\s*,\s*entity\('ticket'\)\s*\)/g,
    "await ticket.openTicketsMenu()",
  );
  content = content.replace(/await\s+sr\.openServiceReportsMenu\(ml\.menuLabel\)/g, "await sr.openServiceReportsMenu(entity('serviceReport'))");

  const usesEntity = content.includes('entity(');
  const usesResolve = content.includes('resolveTestData(');

  if ((usesEntity || usesResolve) && !content.includes("utils/entity/entity.js")) {
    const lines = content.split('\n');
    const pwIdx = lines.findIndex((l) => l.includes('@playwright/test'));
    if (pwIdx >= 0) {
      const toInsert = [];
      if (usesEntity) toInsert.push(ENTITY_IMPORT);
      if (usesResolve) toInsert.push(RESOLVE_IMPORT);
      lines.splice(pwIdx + 1, 0, ...toInsert);
      content = lines.join('\n');
    }
  }

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    return true;
  }
  return false;
}

let n = 0;
for (const file of collectSpecFiles(testsDir)) {
  if (fixFile(file)) {
    n++;
    console.log('Fixed:', path.relative(testsDir, file));
  }
}
console.log(`Fixed ${n} files.`);
