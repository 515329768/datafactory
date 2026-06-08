/**
 * Batch replace this.$set / _this.$set / this.$delete / _this.$delete / Vue.set / Vue.delete
 * in .vue and .js files under src/
 */
const fs = require('fs');
const path = require('path');

const SRC_DIR = path.resolve(__dirname, 'src');

// Collect all .vue and .js files
function walkDir(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walkDir(filePath));
    } else if (/\.(vue|js)$/.test(file)) {
      results.push(filePath);
    }
  }
  return results;
}

/**
 * Extract arguments from a function call starting at the open parenthesis.
 * Returns { args: [string], endPos: number } where endPos is the index after the closing ')'.
 */
function extractArgs(content, openParenPos) {
  let parenDepth = 0;
  let currentArg = '';
  const args = [];
  let inString = false;
  let stringChar = '';
  let i = openParenPos;

  for (; i < content.length; i++) {
    const ch = content[i];

    // Handle string literals
    if (inString) {
      currentArg += ch;
      if (ch === stringChar && content[i - 1] !== '\\') {
        inString = false;
      }
      continue;
    }

    if (ch === '"' || ch === "'" || ch === '`') {
      inString = true;
      stringChar = ch;
      currentArg += ch;
      continue;
    }

    // Skip content inside { } and [ ] — they don't affect comma splitting at paren depth 1
    if (ch === '{' || ch === '[') {
      currentArg += ch;
      let bracketDepth = 1;
      for (i++; i < content.length; i++) {
        const bch = content[i];
        currentArg += bch;

        if (inString) {
          if (bch === stringChar && content[i - 1] !== '\\') {
            inString = false;
          }
          continue;
        }
        if (bch === '"' || bch === "'" || bch === '`') {
          inString = true;
          stringChar = bch;
          continue;
        }
        if (bch === '{' || bch === '[') {
          bracketDepth++;
        } else if (bch === '}' || bch === ']') {
          bracketDepth--;
          if (bracketDepth === 0) break;
        }
      }
      continue;
    }

    if (ch === '(') {
      parenDepth++;
      if (parenDepth > 1) {
        currentArg += ch;
      }
      continue;
    }

    if (ch === ')') {
      parenDepth--;
      if (parenDepth === 0) {
        args.push(currentArg.trim());
        return { args, endPos: i + 1 };
      }
      currentArg += ch;
      continue;
    }

    if (ch === ',' && parenDepth === 1) {
      args.push(currentArg.trim());
      currentArg = '';
      continue;
    }

    currentArg += ch;
  }

  // Should not reach here for valid code
  return null;
}

/**
 * Determine if a key argument needs bracket notation or dot notation.
 * If the key is a simple string literal like 'name', use dot notation: obj.name
 * Otherwise use bracket notation: obj[key]
 */
function formatAccess(obj, key) {
  // Check if key is a simple string literal (only alphanumeric and underscore)
  const simpleStringMatch = key.match(/^['"]([a-zA-Z_][a-zA-Z0-9_]*)['"]$/);
  if (simpleStringMatch) {
    return `${obj}.${simpleStringMatch[1]}`;
  }
  return `${obj}[${key}]`;
}

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  let modified = false;
  const changes = [];

  // Pattern: (this|_this|vm)\.\$set(a, b, c) → a[b] = c
  // Pattern: Vue\.set(a, b, c) → a[b] = c
  const setPattern = /(?:((?:this|_this|vm))\.\$set|Vue\.set)\s*\(/g;

  let match;
  while ((match = setPattern.exec(content)) !== null) {
    const fullMatchStart = match.index;
    const openParenPos = fullMatchStart + match[0].length - 1;
    const result = extractArgs(content, openParenPos);

    if (result && result.args.length === 3) {
      const [arg1, arg2, arg3] = result.args;
      const original = content.substring(fullMatchStart, result.endPos);
      const replacement = `${formatAccess(arg1, arg2)} = ${arg3}`;
      content = content.substring(0, fullMatchStart) + replacement + content.substring(result.endPos);
      changes.push({ original, replacement });
      modified = true;
      // Reset regex since we modified the string
      setPattern.lastIndex = fullMatchStart + replacement.length;
    }
  }

  // Pattern: (this|_this|vm)\.\$delete(a, b) → delete a[b]
  // Pattern: Vue\.delete(a, b) → delete a[b]
  const deletePattern = /(?:((?:this|_this|vm))\.\$delete|Vue\.delete)\s*\(/g;

  while ((match = deletePattern.exec(content)) !== null) {
    const fullMatchStart = match.index;
    const openParenPos = fullMatchStart + match[0].length - 1;
    const result = extractArgs(content, openParenPos);

    if (result && result.args.length === 2) {
      const [arg1, arg2] = result.args;
      const original = content.substring(fullMatchStart, result.endPos);
      const replacement = `delete ${formatAccess(arg1, arg2)}`;
      content = content.substring(0, fullMatchStart) + replacement + content.substring(result.endPos);
      changes.push({ original, replacement });
      modified = true;
      deletePattern.lastIndex = fullMatchStart + replacement.length;
    }
  }

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`\nModified: ${path.relative(SRC_DIR, filePath)}`);
    for (const c of changes) {
      const origSingleLine = c.original.replace(/\n\s*/g, ' ').trim();
      console.log(`  ${origSingleLine}  →  ${c.replacement}`);
    }
  }

  return { filePath, modified, changeCount: changes.length };
}

// Main
const files = walkDir(SRC_DIR);
let totalModified = 0;
let totalChanges = 0;

for (const file of files) {
  const result = processFile(file);
  if (result.modified) {
    totalModified++;
    totalChanges += result.changeCount;
  }
}

console.log(`\n========================================`);
console.log(`Total files modified: ${totalModified}`);
console.log(`Total replacements: ${totalChanges}`);
console.log(`========================================`);
