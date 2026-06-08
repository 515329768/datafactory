const fs = require('fs');
const path = require('path');

const SRC_DIR = path.join(__dirname, 'src');

let totalSlotScope = 0;
let totalVisibleSync = 0;
let modifiedFiles = new Set();

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  let original = content;
  let fileSlotScope = 0;
  let fileVisibleSync = 0;

  // === Task 1: slot-scope replacements ===

  // Pattern 1: slot="xxx" slot-scope="yyy" → #xxx="yyy"
  content = content.replace(/slot="([^"]+)"\s+slot-scope="([^"]+)"/g, (match, slotName, scopeName) => {
    fileSlotScope++;
    return `#${slotName}="${scopeName}"`;
  });

  // Pattern 2: slot-scope="yyy" slot="xxx" → #xxx="yyy" (reversed order)
  content = content.replace(/slot-scope="([^"]+)"\s+slot="([^"]+)"/g, (match, scopeName, slotName) => {
    fileSlotScope++;
    return `#${slotName}="${scopeName}"`;
  });

  // Pattern 3: slot-scope="yyy" alone (no slot attribute) → #default="yyy"
  content = content.replace(/slot-scope="([^"]+)"/g, (match, scopeName) => {
    fileSlotScope++;
    return `#default="${scopeName}"`;
  });

  // === Task 2: :visible.sync replacements ===
  content = content.replace(/:visible\.sync="([^"]+)"/g, (match, expr) => {
    fileVisibleSync++;
    return `v-model="${expr}"`;
  });

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf-8');
    totalSlotScope += fileSlotScope;
    totalVisibleSync += fileVisibleSync;
    modifiedFiles.add(filePath);
    const relPath = path.relative(__dirname, filePath);
    const parts = [];
    if (fileSlotScope > 0) parts.push(`slot-scope: ${fileSlotScope}`);
    if (fileVisibleSync > 0) parts.push(`visible.sync: ${fileVisibleSync}`);
    console.log(`${relPath} — ${parts.join(', ')}`);
  }
}

function walkDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.vue')) {
      processFile(fullPath);
    }
  }
}

console.log('Starting batch replacement...\n');
walkDir(SRC_DIR);
console.log(`\n=== Summary ===`);
console.log(`Modified files: ${modifiedFiles.size}`);
console.log(`slot-scope replacements: ${totalSlotScope}`);
console.log(`:visible.sync replacements: ${totalVisibleSync}`);
console.log(`Total replacements: ${totalSlotScope + totalVisibleSync}`);
