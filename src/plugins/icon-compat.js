/**
 * Element UI font icon compatibility layer for Element Plus (Vue 3)
 *
 * This plugin registers all @element-plus/icons-vue icon components globally
 * using the old Element UI kebab-case naming convention (e.g. "el-icon-edit"),
 * so that existing template code like `<el-icon><el-icon-edit /></el-icon>`
 * continues to work without any changes.
 *
 * It also provides a mapping from old class-name-style identifiers
 * (e.g. "el-icon-edit-outline") to the correct Element Plus component,
 * which the batch-replace script can reference.
 */
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

/**
 * Mapping from Element UI icon suffix (the part after "el-icon-")
 * to the Element Plus icon component export name.
 *
 * Most names follow a simple kebab→PascalCase conversion, but some
 * have special mappings because Element Plus renamed them.
 */
const ICON_NAME_MAP = {
  // --- special / renamed mappings ---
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
  'row-add': 'CirclePlus',       // no direct equivalent, use CirclePlus
  'row-delete': 'CircleClose',   // no direct equivalent, use CircleClose
  'menu': 'Menu',
  // s-prefixed icons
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

/**
 * Convert an Element UI icon suffix to the Element Plus component export name.
 * e.g. "arrow-down" → "ArrowDown", "edit-outline" → "Edit"
 */
function elIconSuffixToComponentName(suffix) {
  if (ICON_NAME_MAP[suffix]) return ICON_NAME_MAP[suffix]
  // Default: kebab-case → PascalCase
  return suffix
    .split('-')
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join('')
}

/**
 * Custom icons that are NOT Element UI font icons.
 * These are project-specific icons rendered via CSS background-image,
 * so they should NOT be registered as Element Plus icon components.
 */
const CUSTOM_ICONS = new Set([
  'status-normal',
  'status-abnormal',
  'operate-edit',
  'operate-view',
  'operate-delete',
  'operate-refresh',
  'detect',
])

export function setupIconCompat(app) {
  // Register all Element Plus icons with the "el-icon-xxx" naming convention
  for (const [componentName, component] of Object.entries(ElementPlusIconsVue)) {
    // Register with PascalCase name (e.g. <Edit />) — skip if already registered
    if (!app.component(componentName)) {
      app.component(componentName, component)
    }

    // Convert PascalCase to kebab-case for "el-icon-xxx" registration
    // e.g. "ArrowDown" → "arrow-down" → "el-icon-arrow-down"
    const kebabSuffix = componentName
      .replace(/([A-Z])/g, '-$1')
      .toLowerCase()
      .replace(/^-/, '')
    const elIconName = 'el-icon-' + kebabSuffix

    // Register with kebab-case name — skip if already registered
    if (!app.component(elIconName)) {
      app.component(elIconName, component)
    }
  }

  // Also register the special/renamed mappings
  for (const [suffix, componentName] of Object.entries(ICON_NAME_MAP)) {
    const component = ElementPlusIconsVue[componentName]
    if (component) {
      const elIconName = 'el-icon-' + suffix
      if (!app.component(elIconName)) {
        app.component(elIconName, component)
      }
    }
  }
}

/**
 * Export the mapping for use by the batch-replace script.
 */
export { ICON_NAME_MAP, elIconSuffixToComponentName, CUSTOM_ICONS }
