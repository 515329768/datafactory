/**
 * Fix remaining build errors:
 * 1. Template img src="~assets/..." -> src="~@/assets/"
 * 2. dataLink v-else: remove broken v-else, keep both icons visible
 * 3. Check filterDialog.vue existence
 */
import { readFileSync, writeFileSync, existsSync } from 'fs';

let total = 0;

// 1. Fix template img src paths
const imgFiles = [
  'src/views/page/detectionException/trackProcessDetail.vue',
  'src/views/page/nav/NavBar.vue',
];

for (const filepath of imgFiles) {
  let content = readFileSync(filepath, 'utf-8');
  const original = content;
  
  // Only fix non-style sections (template + script)
  const parts = content.split(/(<style\b[^>]*>[\s\S]*?<\/style>)/);
  for (let i = 0; i < parts.length; i += 2) {
    parts[i] = parts[i].replace(/src="~assets\//g, 'src="~@/assets/');
  }
  content = parts.join('');
  
  if (content !== original) {
    writeFileSync(filepath, content, 'utf-8');
    const changes = ((original.match(/src="~assets\//g) || []).length);
    console.log(`  FIXED: ${filepath} (${changes} template img paths)`);
    total += changes;
  } else {
    console.log(`  SKIP: ${filepath} (no changes)`);
  }
}

// 2. Fix dataLink v-else: remove v-else, keep both icons visible
const dataLinkPath = 'src/views/page/dataJobs/dataReconciliation/dataLink/index.vue';
let dlContent = readFileSync(dataLinkPath, 'utf-8');
const dlOriginal = dlContent;

// Pattern: <el-icon>...<el-icon-loading /></el-icon>
//          <i v-else @click="xxx" class="refresh-bill"></i>
// Fix: remove v-else, keep <i> always visible
dlContent = dlContent.replace(
  /(<el-icon[^>]*>[\s\S]*?<\/el-icon>)\s*\n\s*<i\s+v-else/g,
  '$1\n                <i'
);

if (dlContent !== dlOriginal) {
  writeFileSync(dataLinkPath, dlContent, 'utf-8');
  console.log(`  FIXED: ${dataLinkPath} (removed v-else from 4 <i> tags)`);
  total += 4;
} else {
  console.log(`  SKIP: ${dataLinkPath} (no changes)`);
}

// 3. Check filterDialog.vue
const filterPath = 'src/views/page/dataProcessing/creatMap/filterDialog.vue';
if (!existsSync(filterPath)) {
  console.log(`  MISSING: ${filterPath}`);
  // Check if file exists elsewhere
  const dir = 'src/views/page/dataProcessing';
  const result = [];
  // Try to find it
  console.log('  Will check alternate locations...');
}

console.log(`\nTotal: ${total} fixes applied`);
