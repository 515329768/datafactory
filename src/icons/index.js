import SvgIcon from '@/components/SvgIcon' // svg component

export function setupIcons(app) {
  app.component('svg-icon', SvgIcon)
}

// Vite: use import.meta.glob instead of require.context
const svgModules = import.meta.glob('./svg/*.svg', { eager: true })
Object.keys(svgModules).forEach((key) => {
  // SVG icons are registered via vite-plugin-svg-icons
})
