const fs = require('fs');
const path = require('path');

const SRC_DIR = path.join(__dirname, 'src');

function walkDir(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walkDir(filePath));
    } else if (file.endsWith('.vue')) {
      results.push(filePath);
    }
  }
  return results;
}

function fixContent(content) {
  let fixed = content;
  let changeCount = 0;

  // Pattern 1: Dynamic paths with ${variable} in getImageUrl
  // e.g. getImageUrl(\x60@/assets/image/jobCanvas/${item.activeImg}`)
  //   -> getImageUrl('@/assets/image/jobCanvas/' + item.activeImg)
  // e.g. getImageUrl(\x60@/assets/xj/ser-${index}-${subIndex}.png`)
  //   -> getImageUrl('@/assets/xj/ser-' + index + '-' + subIndex + '.png')
  const dynamicPattern = /getImageUrl\(\\x60([^`]*?)\$\{([^}]+)\}([^`]*)`\)/g;
  fixed = fixed.replace(dynamicPattern, (match, before, variable, after) => {
    changeCount++;
    // before is the static part before ${}, after is the rest (may contain more ${})
    // We need to handle chained ${} properly, so we'll process the whole thing differently

    // Reconstruct the full template literal content
    const fullContent = before + '${' + variable + '}' + after;

    // Split by ${...} to get alternating static/variable parts
    const parts = [];
    let remaining = fullContent;
    const varRegex = /\$\{([^}]+)\}/g;
    let lastIndex = 0;
    let m;
    while ((m = varRegex.exec(remaining)) !== null) {
      // Static part before this variable
      if (m.index > lastIndex) {
        parts.push({ type: 'static', value: remaining.slice(lastIndex, m.index) });
      }
      parts.push({ type: 'variable', value: m[1] });
      lastIndex = m.index + m[0].length;
    }
    // Trailing static part
    if (lastIndex < remaining.length) {
      parts.push({ type: 'static', value: remaining.slice(lastIndex) });
    }

    // Build concatenation expression
    let result = "'";
    let concatParts = [];
    for (const part of parts) {
      if (part.type === 'static') {
        result += part.value;
      } else {
        concatParts.push(result + "'");
        concatParts.push(part.value);
        result = "'";
      }
    }
    if (result !== "'") {
      concatParts.push(result + "'");
    }

    return 'getImageUrl(' + concatParts.join(' + ') + ')';
  });

  // Pattern 2: Static paths in getImageUrl (no ${} interpolation)
  // e.g. getImageUrl(\x60@/assets/image/nodata.png`)
  //   -> getImageUrl('@/assets/image/nodata.png')
  const staticPattern = /getImageUrl\(\\x60([^`]+)`\)/g;
  fixed = fixed.replace(staticPattern, (match, pathContent) => {
    changeCount++;
    return "getImageUrl('" + pathContent + "')";
  });

  return { content: fixed, changeCount };
}

// Main
const vueFiles = walkDir(SRC_DIR);
let totalChanges = 0;
let filesChanged = 0;

for (const filePath of vueFiles) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const { content: newContent, changeCount } = fixContent(content);

  if (changeCount > 0) {
    fs.writeFileSync(filePath, newContent, 'utf-8');
    totalChanges += changeCount;
    filesChanged++;
    console.log(`Fixed ${changeCount} occurrence(s) in: ${path.relative(SRC_DIR, filePath)}`);
  }
}

console.log(`\nDone! Fixed ${totalChanges} occurrences across ${filesChanged} files.`);
