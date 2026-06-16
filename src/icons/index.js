import DfSvgIcon from '@/components/df-svg-icon' // svg component

export function setupIcons(app) {
  app.component('df-svg-icon', DfSvgIcon)
}

// Vite: use import.meta.glob instead of require.context
const svgModules = import.meta.glob('./svg/*.svg', { eager: true })
Object.keys(svgModules).forEach((key) => {
  // SVG icons are registered via vite-plugin-svg-icons
})
