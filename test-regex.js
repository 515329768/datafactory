// Test regex for el-button with icon class
const regex = /<el-button(\s[^>]*?)class="([^"]*?el-icon-[a-z][a-z0-9-]*[^"]*?)"([^>]*?)>([\s\S]*?)<\/el-button\s*>/g;
const test = `<el-button
  type="primary"
  size="small"
  class="el-icon-search"
  @click="queryTableStructure"
></el-button>`;
const match = regex.exec(test);
console.log('Match:', match ? 'YES' : 'NO');
if (match) {
  console.log('Full match:', match[0]);
  console.log('Before class:', match[1]);
  console.log('Class value:', match[2]);
  console.log('After class:', match[3]);
  console.log('Inner content:', match[4]);
}
