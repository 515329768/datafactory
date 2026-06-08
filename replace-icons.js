/**
 * Batch-replace script: converts Element UI font-icon class usages
 * to Element Plus <el-icon><XxxIcon /></el-icon> component usages.
 *
 * Handles these patterns in <template> sections:
 *   1. <i class="el-icon-xxx"></i>
 *      → <el-icon><XxxIcon /></el-icon>
 *   2. <span class="el-icon-xxx other-class" @click="handler"></span>
 *      → <el-icon class="other-class" @click="handler"><XxxIcon /></el-icon>
 *   3. <el-button class="el-icon-xxx">Text</el-button>
 *      → <el-button><el-icon><XxxIcon /></el-icon>Text</el-button>
 *   4. <el-button class="el-icon-xxx"></el-button>
 *      → <el-button><el-icon><XxxIcon /></el-icon></el-button>
 *   5. <i :class="['el-icon-xxx', ...]"></i>
 *      → <el-icon><XxxIcon /></el-icon>
 *   6. <i :class="cond ? 'el-icon-xxx' : 'el-icon-yyy'"></i>
 *      → <el-icon><component :is="cond ? 'el-icon-xxx' : 'el-icon-yyy'" /></el-icon>
 *
 * Skips:
 *   - <style> blocks entirely
 *   - HTML comments
 *   - el-icon--right / el-icon--left (Element Plus utility classes)
 *   - Custom project icons (el-icon-status-normal, el-icon-row-add, etc.)
 *   - String comparisons in JS (== 'el-icon-xxx') — logged for manual review
 *
 * Usage:
 *   node replace-icons.js          # dry-run (prints changes, no file writes)
 *   node replace-icons.js --write  # actually writes changes
 */

import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'

// ─── Icon name mapping ────────────────────────────────────────────────────────
const ICON_NAME_MAP = {
  'edit-outline': 'Edit',
  'circle-plus-outline': 'CirclePlus',
  'circle-close-outline': 'CircleClose',
  'circle-check-outline': 'CircleCheck',
  'info': 'InfoFilled',
  'question': 'QuestionFilled',
  'warning': 'WarningFilled',
  'warning-outline': 'Warning',
  'success': 'CircleCheckFilled',
  'error': 'CircleCloseFilled',
  'star-on': 'StarFilled',
  'star-off': 'Star',
  'more-outline': 'MoreFilled',
  'date': 'Calendar',
  'time': 'Clock',
  'folder-opened': 'FolderOpened',
  'picture-outline': 'PictureFilled',
  'phone-outline': 'PhoneFilled',
  'location-outline': 'LocationFilled',
  'full-screen': 'FullScreen',
  'copy-document': 'CopyDocument',
  'zoom-in': 'ZoomIn',
  'zoom-out': 'ZoomOut',
  'document-copy': 'DocumentCopy',
  'd-arrow-left': 'DArrowLeft',
  'd-arrow-right': 'DArrowRight',
  'refresh-left': 'RefreshLeft',
  'refresh-right': 'RefreshRight',
  'row-add': 'CirclePlus',
  'row-delete': 'CircleClose',
  'menu': 'Menu',
  's-grid': 'Grid',
  's-data': 'DataAnalysis',
  's-management': 'Management',
  's-order': 'Document',
  's-flag': 'Flag',
  's-comment': 'ChatDotSquare',
  's-custom': 'UserFilled',
  's-tools': 'Tools',
  's-release': 'TurnOff',
  's-check': 'CircleCheck',
  's-promotion': 'Promotion',
  's-home': 'HomeFilled',
  's-help': 'QuestionFilled',
  's-goods': 'Goods',
  's-shop': 'Shop',
  's-open': 'Open',
  's-fold': 'Fold',
  's-unfold': 'Expand',
  's-operation': 'Operation',
  's-platform': 'Platform',
  's-cooperation': 'Connection',
  's-marketing': 'TrendCharts',
  's-claim': 'Stamp',
  's-finance': 'Money',
  's-ticket': 'Ticket',
}

// Custom project icons that should NOT be replaced
const CUSTOM_ICONS = new Set([
  'status-normal',
  'status-abnormal',
  'operate-edit',
  'operate-view',
  'operate-delete',
  'operate-refresh',
  'detect',
])

// Utility classes that should NOT be replaced
const UTILITY_CLASSES = new Set([
  'el-icon--right',
  'el-icon--left',
])

function elIconSuffixToComponentName(suffix) {
  if (ICON_NAME_MAP[suffix]) return ICON_NAME_MAP[suffix]
  return suffix
    .split('-')
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join('')
}

function isCustomIcon(suffix) {
  return CUSTOM_ICONS.has(suffix)
}

// ─── File traversal ───────────────────────────────────────────────────────────
function getAllVueFiles(dir) {
  const results = []
  const entries = readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const fullPath = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.git') continue
      results.push(...getAllVueFiles(fullPath))
    } else if (entry.name.endsWith('.vue')) {
      results.push(fullPath)
    }
  }
  return results
}

// ─── Replacement logic ────────────────────────────────────────────────────────

/**
 * Check if a position in the template is inside an HTML comment
 */
function isInComment(template, position) {
  // Look backwards for <!--
  const before = template.substring(Math.max(0, position - 500), position)
  const lastCommentStart = before.lastIndexOf('<!--')
  if (lastCommentStart === -1) return false
  const lastCommentEnd = before.lastIndexOf('-->')
  return lastCommentStart > lastCommentEnd
}

/**
 * Extract replaceable el-icon-xxx classes from a class attribute value string.
 * Returns { replaceable: [...], all: [...] }
 */
function extractIconClasses(classValue) {
  const allIcons = classValue.match(/el-icon-[a-z][a-z0-9-]*/g) || []
  const replaceable = allIcons.filter(cls => {
    if (UTILITY_CLASSES.has(cls)) return false
    const suffix = cls.replace('el-icon-', '')
    if (isCustomIcon(suffix)) return false
    return true
  })
  return { replaceable, all: allIcons }
}

/**
 * Remove icon classes from a class attribute value, keeping other classes.
 */
function removeIconClasses(classValue, iconClasses) {
  let result = classValue
  for (const cls of iconClasses) {
    result = result.replace(cls, '')
  }
  return result.replace(/\s+/g, ' ').trim()
}

/**
 * Rebuild an opening tag's attributes after removing the icon class.
 * Returns { attrs: string, removedClass: string }
 */
function rebuildAttributes(fullAttrs, classValue, iconClassesToRemove) {
  const remainingClasses = removeIconClasses(classValue, iconClassesToRemove)
  // Replace the class attribute in fullAttrs
  let newAttrs = fullAttrs.replace(`class="${classValue}"`, remainingClasses ? `class="${remainingClasses}"` : '')
  // Clean up double spaces
  newAttrs = newAttrs.replace(/\s+/g, ' ').replace(/\s+>/g, '>').replace(/\s+\/>/g, '/>')
  return { attrs: newAttrs, remainingClasses }
}

function replaceTemplateIcons(template) {
  let result = template
  let changeCount = 0
  const manualReviewItems = []

  // ═══════════════════════════════════════════════════════════════
  // Pattern A: <i class="el-icon-xxx ...">...</i>
  //   and <span class="el-icon-xxx ...">...</span>
  //   → <el-icon class="other-classes" other-attrs><XxxIcon /></el-icon>
  // ═══════════════════════════════════════════════════════════════
  const standaloneIconRegex = /<(i|span)(\s[^>]*?)class="([^"]*?el-icon-[a-z][a-z0-9-]*[^"]*?)"([^>]*?)>([\s\S]*?)<\/\1\s*>/g

  result = result.replace(standaloneIconRegex, (match, tag, beforeClass, classValue, afterClass, innerContent, offset) => {
    if (isInComment(template, offset)) return match

    const { replaceable } = extractIconClasses(classValue)
    if (replaceable.length === 0) return match

    if (replaceable.length > 1) {
      manualReviewItems.push(`Multiple icon classes on <${tag}>: class="${classValue}"`)
      return match
    }

    const iconClass = replaceable[0]
    const suffix = iconClass.replace('el-icon-', '')
    const componentName = elIconSuffixToComponentName(suffix)
    const remainingClasses = removeIconClasses(classValue, replaceable)

    // Build attributes for <el-icon>
    const otherAttrs = (beforeClass + afterClass).trim()
    let elIconAttrs = ''
    if (remainingClasses) {
      elIconAttrs += ` class="${remainingClasses}"`
    }
    if (otherAttrs) {
      elIconAttrs += ' ' + otherAttrs
    }

    changeCount++
    return `<el-icon${elIconAttrs}><${componentName} /></el-icon>`
  })

  // ═══════════════════════════════════════════════════════════════
  // Pattern B: <el-button class="el-icon-xxx ...">Text</el-button>
  //   → <el-button class="other-classes" other-attrs><el-icon><XxxIcon /></el-icon>Text</el-button>
  //   For icon-only buttons (no text), same treatment.
  // ═══════════════════════════════════════════════════════════════
  const buttonIconRegex = /<el-button(\s[^>]*?)class="([^"]*?el-icon-[a-z][a-z0-9-]*[^"]*?)"([^>]*?)>([\s\S]*?)<\/el-button\s*>/g

  result = result.replace(buttonIconRegex, (match, beforeClass, classValue, afterClass, innerContent, offset) => {
    if (isInComment(template, offset)) return match

    const { replaceable } = extractIconClasses(classValue)
    if (replaceable.length === 0) return match

    if (replaceable.length > 1) {
      manualReviewItems.push(`Multiple icon classes on <el-button>: class="${classValue}"`)
      return match
    }

    const iconClass = replaceable[0]
    const suffix = iconClass.replace('el-icon-', '')
    const componentName = elIconSuffixToComponentName(suffix)
    const remainingClasses = removeIconClasses(classValue, replaceable)

    // Build attributes for <el-button>
    const otherAttrs = (beforeClass + afterClass).trim()
    let btnAttrs = ''
    if (remainingClasses) {
      btnAttrs += ` class="${remainingClasses}"`
    }
    if (otherAttrs) {
      btnAttrs += ' ' + otherAttrs
    }

    // Insert <el-icon> before any text content
    const iconComponent = `<el-icon><${componentName} /></el-icon>`
    const newInnerContent = iconComponent + innerContent.trimStart()

    changeCount++
    return `<el-button${btnAttrs}>${newInnerContent}</el-button>`
  })

  // ═══════════════════════════════════════════════════════════════
  // Pattern C: <i :class="['el-icon-xxx', ...]">...</i>
  //   and <span :class="['el-icon-xxx', ...]">...</span>
  //   → <el-icon :class="[...remaining...]" other-attrs><XxxIcon /></el-icon>
  // ═══════════════════════════════════════════════════════════════
  const dynamicClassArrayRegex = /<(i|span)(\s[^>]*?):class="\[([^\]]*?)\]"([^>]*?)>([\s\S]*?)<\/\1\s*>/g

  result = result.replace(dynamicClassArrayRegex, (match, tag, beforeClass, classExpr, afterClass, innerContent, offset) => {
    if (isInComment(template, offset)) return match

    // Find el-icon-xxx strings in the array expression
    const iconClassStrings = classExpr.match(/'el-icon-[a-z][a-z0-9-]*'/g) || []

    const replaceable = iconClassStrings.filter(str => {
      const cls = str.replace(/'/g, '')
      if (UTILITY_CLASSES.has(cls)) return false
      const suffix = cls.replace('el-icon-', '')
      if (isCustomIcon(suffix)) return false
      return true
    })

    if (replaceable.length === 0) return match

    if (replaceable.length > 1) {
      manualReviewItems.push(`Multiple dynamic icon classes on <${tag}>: :class="[${classExpr}]"`)
      return match
    }

    const iconClassStr = replaceable[0]
    const iconClass = iconClassStr.replace(/'/g, '')
    const suffix = iconClass.replace('el-icon-', '')
    const componentName = elIconSuffixToComponentName(suffix)

    // Remove the icon class string from the :class expression
    let remainingExpr = classExpr
      .replace(iconClassStr, '')
      .replace(/,\s*,/g, ',')
      .replace(/\[\s*,/, '[')
      .replace(/,\s*\]/, ']')
      .trim()

    const otherAttrs = (beforeClass + afterClass).trim()
    let elIconAttrs = ''
    if (remainingExpr && remainingExpr !== '[]') {
      elIconAttrs += ` :class="[${remainingExpr}]"`
    }
    if (otherAttrs) {
      elIconAttrs += ' ' + otherAttrs
    }

    changeCount++
    return `<el-icon${elIconAttrs}><${componentName} /></el-icon>`
  })

  // ═══════════════════════════════════════════════════════════════
  // Pattern D: <i :class="condition ? 'el-icon-xxx' : 'el-icon-yyy'"></i>
  //   → <el-icon other-attrs><component :is="condition ? 'el-icon-xxx' : 'el-icon-yyy'" /></el-icon>
  //   This uses the globally registered el-icon-xxx component names.
  // ═══════════════════════════════════════════════════════════════
  const dynamicClassTernaryRegex = /<(i|span)(\s[^>]*?):class="([^"]*?\?.*?'el-icon-[a-z][a-z0-9-]*'[^"]*?)"([^>]*?)>([\s\S]*?)<\/\1\s*>/g

  result = result.replace(dynamicClassTernaryRegex, (match, tag, beforeClass, classExpr, afterClass, innerContent, offset) => {
    if (isInComment(template, offset)) return match

    const otherAttrs = (beforeClass + afterClass).trim()
    let elIconAttrs = ''
    if (otherAttrs) {
      elIconAttrs += ' ' + otherAttrs
    }

    changeCount++
    return `<el-icon${elIconAttrs}><component :is="${classExpr}" /></el-icon>`
  })

  // ═══════════════════════════════════════════════════════════════
  // Pattern E: <el-button :class="['el-icon-xxx', ...]">Text</el-button>
  //   → <el-button :class="[...remaining...]" other-attrs><el-icon><XxxIcon /></el-icon>Text</el-button>
  // ═══════════════════════════════════════════════════════════════
  const buttonDynamicArrayRegex = /<el-button(\s[^>]*?):class="\[([^\]]*?)\]"([^>]*?)>([\s\S]*?)<\/el-button\s*>/g

  result = result.replace(buttonDynamicArrayRegex, (match, beforeClass, classExpr, afterClass, innerContent, offset) => {
    if (isInComment(template, offset)) return match

    const iconClassStrings = classExpr.match(/'el-icon-[a-z][a-z0-9-]*'/g) || []

    const replaceable = iconClassStrings.filter(str => {
      const cls = str.replace(/'/g, '')
      if (UTILITY_CLASSES.has(cls)) return false
      const suffix = cls.replace('el-icon-', '')
      if (isCustomIcon(suffix)) return false
      return true
    })

    if (replaceable.length === 0) return match

    if (replaceable.length > 1) {
      manualReviewItems.push(`Multiple dynamic icon classes on <el-button>: :class="[${classExpr}]"`)
      return match
    }

    const iconClassStr = replaceable[0]
    const iconClass = iconClassStr.replace(/'/g, '')
    const suffix = iconClass.replace('el-icon-', '')
    const componentName = elIconSuffixToComponentName(suffix)

    let remainingExpr = classExpr
      .replace(iconClassStr, '')
      .replace(/,\s*,/g, ',')
      .replace(/\[\s*,/, '[')
      .replace(/,\s*\]/, ']')
      .trim()

    const otherAttrs = (beforeClass + afterClass).trim()
    let btnAttrs = ''
    if (remainingExpr && remainingExpr !== '[]') {
      btnAttrs += ` :class="[${remainingExpr}]"`
    }
    if (otherAttrs) {
      btnAttrs += ' ' + otherAttrs
    }

    const iconComponent = `<el-icon><${componentName} /></el-icon>`
    const newInnerContent = iconComponent + innerContent.trimStart()

    changeCount++
    return `<el-button${btnAttrs}>${newInnerContent}</el-button>`
  })

  // ═══════════════════════════════════════════════════════════════
  // Pattern F: <el-button :class="cond ? 'el-icon-xxx' : 'el-icon-yyy'">Text</el-button>
  //   → <el-button other-attrs><el-icon><component :is="cond ? 'el-icon-xxx' : 'el-icon-yyy'" /></el-icon>Text</el-button>
  // ═══════════════════════════════════════════════════════════════
  const buttonDynamicTernaryRegex = /<el-button(\s[^>]*?):class="([^"]*?\?.*?'el-icon-[a-z][a-z0-9-]*'[^"]*?)"([^>]*?)>([\s\S]*?)<\/el-button\s*>/g

  result = result.replace(buttonDynamicTernaryRegex, (match, beforeClass, classExpr, afterClass, innerContent, offset) => {
    if (isInComment(template, offset)) return match

    const otherAttrs = (beforeClass + afterClass).trim()
    let btnAttrs = ''
    if (otherAttrs) {
      btnAttrs += ' ' + otherAttrs
    }

    const iconComponent = `<el-icon><component :is="${classExpr}" /></el-icon>`
    const newInnerContent = iconComponent + innerContent.trimStart()

    changeCount++
    return `<el-button${btnAttrs}>${newInnerContent}</el-button>`
  })

  return { result, changeCount, manualReviewItems }
}

/**
 * Find string comparisons with el-icon-xxx for manual review
 */
function findStringComparisons(content) {
  const comparisons = []
  const regex = /==\s*['"]el-icon-[a-z][a-z0-9-]*['"]/g
  let m
  while ((m = regex.exec(content)) !== null) {
    comparisons.push(m[0])
  }
  return comparisons
}

/**
 * Find el-icon-xxx in JS template strings for manual review
 */
function findTemplateStrings(content) {
  const strings = []
  const regex = /<i\s+class="el-icon-[a-z][a-z0-9-]*"[^>]*><\/i>/g
  let m
  while ((m = regex.exec(content)) !== null) {
    strings.push(m[0])
  }
  return strings
}

// ─── Main ─────────────────────────────────────────────────────────────────────
const ROOT_DIR = join(import.meta.dirname, 'src')
const isWriteMode = process.argv.includes('--write')

const vueFiles = getAllVueFiles(ROOT_DIR)
console.log(`Found ${vueFiles.length} .vue files\n`)

let totalChanges = 0
const allManualReviewItems = []
const filesChanged = []

for (const filePath of vueFiles) {
  const content = readFileSync(filePath, 'utf-8')
  const relPath = relative(import.meta.dirname, filePath)

  // Extract the outer <template> section (handle nested <template> tags)
  const templateStart = content.search(/<template[^>]*>/)
  if (templateStart === -1) continue
  // Find the matching </template> by counting nesting
  const templateTagEnd = content.indexOf('>', templateStart) + 1
  let depth = 1
  let pos = templateTagEnd
  let templateEndPos = -1
  while (depth > 0 && pos < content.length) {
    const nextOpen = content.indexOf('<template', pos)
    const nextClose = content.indexOf('</template', pos)
    if (nextClose === -1) break
    if (nextOpen !== -1 && nextOpen < nextClose) {
      depth++
      pos = nextOpen + 9
    } else {
      depth--
      if (depth === 0) {
        templateEndPos = nextClose
      }
      pos = nextClose + 11
    }
  }
  if (templateEndPos === -1) continue

  const templateContent = content.substring(templateTagEnd, templateEndPos)
  const { result: newTemplate, changeCount, manualReviewItems } = replaceTemplateIcons(templateContent)

  // Find string comparisons for manual review
  const comparisons = findStringComparisons(content)
  const templateStrings = findTemplateStrings(content)

  if (changeCount > 0 || manualReviewItems.length > 0 || comparisons.length > 0 || templateStrings.length > 0) {
    if (changeCount > 0) {
      const newContent = content.substring(0, templateTagEnd) + newTemplate + content.substring(templateEndPos)
      if (isWriteMode) {
        writeFileSync(filePath, newContent, 'utf-8')
        console.log(`✅ ${relPath}: ${changeCount} replacement(s) written`)
      } else {
        console.log(`🔍 [DRY-RUN] ${relPath}: ${changeCount} replacement(s) would be made`)
      }
      totalChanges += changeCount
      filesChanged.push(relPath)
    }

    if (manualReviewItems.length > 0) {
      for (const item of manualReviewItems) {
        allManualReviewItems.push({ file: relPath, item })
      }
    }

    if (comparisons.length > 0) {
      for (const cmp of comparisons) {
        allManualReviewItems.push({ file: relPath, item: `String comparison: ${cmp}` })
      }
    }

    if (templateStrings.length > 0) {
      for (const str of templateStrings) {
        allManualReviewItems.push({ file: relPath, item: `JS template string: ${str}` })
      }
    }
  }
}

console.log(`\n${'='.repeat(60)}`)
console.log(`Total replacements: ${totalChanges}`)
console.log(`Files affected: ${filesChanged.length}`)

if (allManualReviewItems.length > 0) {
  console.log(`\n⚠️  Items requiring manual review (${allManualReviewItems.length}):`)
  for (const { file, item } of allManualReviewItems) {
    console.log(`  - ${file}: ${item}`)
  }
}

if (!isWriteMode) {
  console.log(`\n💡 Run with --write flag to apply changes: node replace-icons.js --write`)
}
