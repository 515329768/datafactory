/**
 * Fix v-else without adjacent v-if in Vue templates.
 * Pattern: <el-table-column prop="xxx"> ... <el-icon>...</el-icon> <i v-else> - </i>
 * Fix: add v-if="scope.row.xxx" to <el-icon>
 */
import { readFileSync, writeFileSync } from 'fs';

function processFile(filepath) {
    let content = readFileSync(filepath, 'utf-8');
    let original = content;
    let lines = content.split('\n');
    let changes = 0;

    // Find lines with <i v-else> or <i v-else-if that lack adjacent v-if
    for (let i = 0; i < lines.length; i++) {
        // Look for <i v-else> - </i> or <i v-else-if="...">
        const velseMatch = lines[i].match(/^\s*(<i\s+v-else(?:_if)?[^>]*>.*?<\/i>)/);
        if (!velseMatch) continue;

        // Check if the previous element has v-if
        // We need to look backwards for the <el-icon> sibling (the element before this)
        let j = i - 1;
        while (j >= 0 && lines[j].trim() === '') j--;
        
        if (j < 0) continue;
        
        // The previous element line should be something containing <el-icon>
        // Check if it already has v-if
        if (lines[j].includes('v-if=')) continue; // already has v-if
        
        // If it's an <el-icon> without v-if, we need to find the prop
        if (lines[j].includes('<el-icon') && !lines[j].includes('v-if=')) {
            // Look backward for the prop attribute
            let k = i - 1;
            let foundProp = null;
            while (k >= 0 && k > i - 20) {
                const propMatch = lines[k].match(/prop="(\w+)"/);
                if (propMatch) {
                    foundProp = propMatch[1];
                    break;
                }
                k--;
            }
            
            if (foundProp) {
                // Add v-if to the <el-icon> line
                const iconLine = lines[j];
                // <el-icon> could be self-closing or have children
                // Insert v-if after <el-icon
                const fixedIconLine = iconLine.replace('<el-icon', `<el-icon v-if="scope.row.${foundProp}"`);
                if (fixedIconLine !== iconLine) {
                    lines[j] = fixedIconLine;
                    changes++;
                    console.log(`  Line ${j+1}: added v-if="scope.row.${foundProp}"`);
                }
            }
        }
    }

    content = lines.join('\n');
    if (content !== original) {
        writeFileSync(filepath, content, 'utf-8');
    }
    return changes;
}

// Files to process
const files = [
    'src/views/page/detectionException/detectionExceptionInfo.vue',
    'src/views/page/detectionException/trackProcessDetail.vue',
    'src/views/page/dataJobs/dataReconciliation/dataLink/index.vue',
];

let total = 0;
for (const f of files) {
    try {
        console.log(`Processing: ${f}`);
        const c = processFile(f);
        console.log(`  -> ${c} changes`);
        total += c;
    } catch (e) {
        console.error(`  ERROR: ${e.message}`);
    }
}
console.log(`\nTotal: ${total} v-else fixes applied`);
