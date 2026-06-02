/**
 * Fix asset paths in SCSS blocks: url(~assets/ -> url(~@/assets/
 */
import { readFileSync, writeFileSync } from 'fs';

const files = [
  'src/views/layout/components/Topbar.vue',
  'src/views/page/detectionException/exceptionTrack.vue',
  'src/views/page/detectionException/exceptionTrackProcess.vue',
  'src/views/page/detectionException/trackProcessDetail.vue',
  'src/views/page/nav/NavBar.vue',
];

let total = 0;
for (const filepath of files) {
  try {
    let content = readFileSync(filepath, 'utf-8');
    const original = content;

    // Only replace inside <style> blocks
    const styleRegex = /<style\b[^>]*>[\s\S]*?<\/style>/g;
    content = content.replace(styleRegex, (match) => {
      const fixed = match.replace(/url\(~assets\//g, 'url(~@/assets/');
      return fixed;
    });

    if (content !== original) {
      writeFileSync(filepath, content, 'utf-8');
      const changes = ((original.match(/<style[\s\S]*?<\/style>/g) || [''])[0]
        .match(/url\(~assets\//g) || []).length;
      console.log(`  FIXED: ${filepath}`);
      total++;
    } else {
      console.log(`  SKIP: ${filepath}`);
    }
  } catch (e) {
    console.error(`  ERROR: ${filepath}: ${e.message}`);
  }
}

console.log(`\nTotal: ${total} files fixed`);
