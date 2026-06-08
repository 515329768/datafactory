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

  // Fix unquoted kebab-case keys in :class object syntax
  // e.g. :class="{ my-icon: ... }" -> :class="{ 'my-icon': ... }"
  // Match patterns like { word-word: ... } where the key contains a hyphen
  content = content.replace(/:class="(\{[^"]*})"/g, (match, classObj) => {
    let fixed = classObj.replace(/(\{\s*|,\s*)([a-zA-Z]+-[a-zA-Z-]+)(\s*:)/g, "$1'$2'$3")
    return ':class="' + fixed + '"'
  })

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8')
    totalFixed++
    console.log('Fixed: ' + path.relative(__dirname, file))
  }
})

console.log('Total files fixed: ' + totalFixed)
