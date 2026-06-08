const fs = require('fs')
const path = require('path')

function walkDir(dir) {
  let results = []
  const list = fs.readdirSync(dir)
  list.forEach(file => {
    const filePath = path.join(dir, file)
    const stat = fs.statSync(filePath)
    if (stat && stat.isDirectory()) {
      results = results.concat(walkDir(filePath))
    } else if (file.endsWith('.vue')) {
      results.push(filePath)
    }
  })
  return results
}

const srcDir = path.join(__dirname, 'src')
const files = walkDir(srcDir)
let totalFixed = 0

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8')
  const original = content

  // Fix: class="[ ... ]" -> :class="[ ... ]" for el-icon tags
  // The replace script incorrectly put array/object syntax in static class attribute
  content = content.replace(/(<el-icon\s+)class="(\[[\s\S]*?\])"/g, (match, prefix, classValue) => {
    let cleaned = classValue
    // Remove empty string elements like '', or ""
    cleaned = cleaned.replace(/['"]\s*,?\s*/g, '')
    // Remove leading/trailing commas and spaces in array
    cleaned = cleaned.replace(/^\[\s*,?\s*/, '[')
    cleaned = cleaned.replace(/\s*,?\s*\]$/, ']')
    // If only an object remains, simplify to just the object
    cleaned = cleaned.replace(/^\[\s*(\{[\s\S]*\})\s*\]$/, '$1')
    // If empty, remove entirely
    if (cleaned === '[]' || cleaned === '') {
      return prefix
    }
    return prefix + ':class="' + cleaned + '"'
  })

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8')
    totalFixed++
    console.log('Fixed: ' + path.relative(__dirname, file))
  }
})

console.log('Total files fixed: ' + totalFixed)
