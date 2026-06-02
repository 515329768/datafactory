/**
 * Replace /deep/ with :deep() in Vue SFC <style> blocks.
 * 
 * /deep/ .foo {        -> :deep(.foo) {
 * .bar /deep/ .foo {   -> .bar :deep(.foo) {
 * /deep/ .foo, /deep/ .bar { -> :deep(.foo), :deep(.bar) {
 * .el-table /deep/ .cell { -> .el-table :deep(.cell) {
 */
import { readFileSync, writeFileSync } from 'fs';
import { execSync } from 'child_process';

// Get all Vue files via dir /s command
const result = execSync('dir /s /b src\\*.vue 2>nul', { encoding: 'utf8', shell: true });
const files = result.trim().split('\r\n').filter(Boolean);
console.log(`Found ${files.length} Vue files`);

function fixStyleBlock(styleContent) {
    const lines = styleContent.split('\n');
    const result = [];

    for (let line of lines) {
        if (!line.includes('/deep/')) {
            result.push(line);
            continue;
        }

        // Process all /deep/ on this line
        while (line.includes('/deep/')) {
            const idx = line.indexOf('/deep/');
            
            // Check it's a combinator (preceded by whitespace or start of line)
            // Skip if /deep/ is inside a class name or string
            if (idx > 0 && line[idx - 1] !== ' ' && line[idx - 1] !== '\t' && line[idx - 1] !== '\r') {
                break;
            }

            const afterSlash = idx + 6; // length of '/deep/'
            let scanPos = afterSlash;
            
            // Skip whitespace after /deep/
            while (scanPos < line.length && (line[scanPos] === ' ' || line[scanPos] === '\t')) {
                scanPos++;
            }

            if (scanPos >= line.length || line[scanPos] === '{' || line[scanPos] === '}' || line[scanPos] === ',' || line[scanPos] === ';') {
                // /deep/ with nothing after - just remove /deep/
                line = line.slice(0, idx) + line.slice(idx + 6);
                continue;
            }

            // Find the end of this selector segment
            const selectorStart = scanPos;
            let selectorEnd = selectorStart;
            let parenDepth = 0;

            while (selectorEnd < line.length) {
                const ch = line[selectorEnd];
                if (ch === '(') parenDepth++;
                else if (ch === ')') parenDepth--;
                else if ((ch === '{' || ch === ',' || ch === ';') && parenDepth === 0) break;
                selectorEnd++;
            }

            // Trim trailing whitespace from selector
            let selector = line.slice(selectorStart, selectorEnd).trimEnd();

            // Build new line: prefix + :deep(selector) + suffix
            const prefix = line.slice(0, idx);
            const suffix = line.slice(selectorEnd);
            line = prefix + ':deep(' + selector + ')' + suffix;
        }

        result.push(line);
    }

    return result.join('\n');
}

function processFile(filepath) {
    const content = readFileSync(filepath, 'utf-8');
    const original = content;

    // Replace inside <style> blocks
    const styleRegex = /<style\b[^>]*>[\s\S]*?<\/style>/g;
    const fixed = content.replace(styleRegex, (match) => {
        const bodyMatch = match.match(/>([\s\S]*)<\/style>/);
        if (!bodyMatch) return match;
        const body = bodyMatch[1];
        const fixedBody = fixStyleBlock(body);
        return match.replace(body, fixedBody);
    });

    if (fixed !== original) {
        writeFileSync(filepath, fixed, 'utf-8');
        return true;
    }
    return false;
}

let changed = 0;
for (const filepath of files) {
    try {
        if (processFile(filepath)) {
            console.log('  FIXED:', filepath);
            changed++;
        }
    } catch (e) {
        console.error('  ERROR:', filepath, e.message);
    }
}

console.log(`\nDone. Changed ${changed} of ${files.length} files.`);
