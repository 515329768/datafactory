const fs = require('fs');
const path = require('path');

function findVueFiles(dir) {
  let results = [];
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory() && item !== 'node_modules') {
      results = results.concat(findVueFiles(fullPath));
    } else if (item.endsWith('.vue')) {
      results.push(fullPath);
    }
  }
  return results;
}

const srcDir = 'E:/devproject/datafactory/governance-3.8.0-vue3/src';
const files = findVueFiles(srcDir);
const issues = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf-8');

  // Remove HTML comments first
  const noComments = content.replace(/<!--[\s\S]*?-->/g, '');

  const lines = noComments.split('\n');

  // Track ALL component openings/closings with a stack
  let parentStack = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Track any component opening
    const componentOpenMatch = line.match(/<([a-zA-Z][\w-]*)\b/);
    if (componentOpenMatch) {
      const tagName = componentOpenMatch[1];
      // Check if self-closing
      const selfClose = line.match(/\/\s*>/);
      if (!selfClose) {
        parentStack.push({ name: tagName, line: i + 1, slots: {} });
      }
    }

    // Track component closings
    const componentCloseMatch = line.match(/<\/([a-zA-Z][\w-]*)>/);
    if (componentCloseMatch) {
      // Pop until we find matching tag
      while (parentStack.length > 0) {
        const top = parentStack[parentStack.length - 1];
        if (top.name === componentCloseMatch[1]) {
          const closed = parentStack.pop();
          // Only check for duplicate slots in "container" components
          // that have direct <template #slot> children
          for (const [slotName, occurrences] of Object.entries(closed.slots)) {
            if (occurrences.length > 1) {
              issues.push({
                file: path.relative(srcDir, file),
                parent: closed.name,
                parentLine: closed.line,
                slotName,
                count: occurrences.length,
                lines: occurrences
              });
            }
          }
          break;
        } else {
          parentStack.pop();
        }
      }
    }

    // Track slot names in current parent
    const slotMatch = line.match(/<template\s+#(\w+)/);
    if (slotMatch && parentStack.length > 0) {
      const slotName = slotMatch[1];
      const current = parentStack[parentStack.length - 1];
      if (!current.slots[slotName]) {
        current.slots[slotName] = [];
      }
      current.slots[slotName].push(i + 1);
    }
  }
}

if (issues.length === 0) {
  console.log('No duplicate slot names found!');
} else {
  console.log('Found duplicate slot names:');
  for (const issue of issues) {
    console.log('  File: ' + issue.file);
    console.log('  Parent: <' + issue.parent + '> at line ' + issue.parentLine);
    console.log('  Slot: #' + issue.slotName + ' appears ' + issue.count + ' times at lines ' + issue.lines.join(', '));
    console.log();
  }
}
