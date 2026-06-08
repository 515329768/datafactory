// Vite-compatible static image imports
// Replaces webpack's require() for static assets

import nodataImg from '@/assets/image/nodata.png'
import notreeImg from '@/assets/image/notree.png'
import notextImg from '@/assets/image/notext.png'
import nocardImg from '@/assets/image/nocard.png'
import noconfigImg from '@/assets/image/noconfig.png'
import nomodelImg from '@/assets/image/nomodel.png'
import norelevancyImg from '@/assets/image/norelevancy.png'

export const images = {
  nodata: nodataImg,
  notree: notreeImg,
  notext: notextImg,
  nocard: nocardImg,
  noconfig: noconfigImg,
  nomodel: nomodelImg,
  norelevancy: norelevancyImg,
}

// Dynamic image loading via import.meta.glob for pattern-based imports
const imageModules = import.meta.glob('@/assets/image/**/*.png', { eager: true, import: 'default' })
const qualityModules = import.meta.glob('@/assets/quality-home/*.png', { eager: true, import: 'default' })
const jobCanvasModules = import.meta.glob('@/assets/image/jobCanvas/*.png', { eager: true, import: 'default' })
const xjModules = import.meta.glob('@/assets/xj/*.png', { eager: true, import: 'default' })
const xjGaModules = import.meta.glob('@/assets/xj_ga/*.png', { eager: true, import: 'default' })
const g6MockModules = import.meta.glob('@/assets/g6Mock/*.png', { eager: true, import: 'default' })

function resolveModulePath(modules, path) {
  // Try exact match first
  if (modules[path]) return modules[path]
  // Try with /src prefix
  const srcPath = '/src' + path.replace('@', '')
  if (modules[srcPath]) return modules[srcPath]
  // Try partial match
  for (const key of Object.keys(modules)) {
    if (key.endsWith(path.replace('@/', '/')) || key.includes(path.replace('@/', '/'))) {
      return modules[key]
    }
  }
  return null
}

/**
 * Get image URL by path - replaces require(`@/assets/...`)
 * @param {string} path - image path like '@/assets/image/nodata.png'
 * @returns {string} image URL
 */
export function getImageUrl(path) {
  // Static known images
  if (path.includes('nodata.png')) return nodataImg
  if (path.includes('notree.png')) return notreeImg
  if (path.includes('notext.png')) return notextImg
  if (path.includes('nocard.png')) return nocardImg
  if (path.includes('noconfig.png')) return noconfigImg
  if (path.includes('nomodel.png')) return nomodelImg
  if (path.includes('norelevancy.png')) return norelevancyImg

  // Dynamic resolution
  let result = resolveModulePath(imageModules, path)
  if (result) return result

  result = resolveModulePath(qualityModules, path)
  if (result) return result

  result = resolveModulePath(jobCanvasModules, path)
  if (result) return result

  result = resolveModulePath(xjModules, path)
  if (result) return result

  result = resolveModulePath(xjGaModules, path)
  if (result) return result

  result = resolveModulePath(g6MockModules, path)
  if (result) return result

  console.warn(`[getImageUrl] Image not found: ${path}`)
  return ''
}

export default images
