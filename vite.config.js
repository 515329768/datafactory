import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import { nodePolyfills } from 'vite-plugin-node-polyfills'
import path from 'path'
import fs from 'fs'

export default defineConfig({
  plugins: [
    vue(),
    createSvgIconsPlugin({
      iconDirs: [path.resolve(__dirname, 'src/icons/svg')],
      symbolId: 'icon-[dir]-[name]',
    }),
    nodePolyfills({
      include: ['timers', 'path', 'os'],
    }),
    // Resolve directory imports to index.vue (e.g. ./commonTable -> ./commonTable/index.vue)
    {
      name: 'resolve-vue-directory',
      enforce: 'pre',
      async resolveId(source, importer) {
        if (!importer || !source.startsWith('.')) return
        const dir = path.dirname(importer)
        const resolved = path.resolve(dir, source)
        try {
          if (fs.statSync(resolved).isDirectory()) {
            const indexPath = path.join(resolved, 'index.vue')
            if (fs.existsSync(indexPath)) return indexPath
          }
        } catch (e) {}
      },
    },
    // Transform ~@/ prefix in SCSS @import to @/ for Vite compatibility
    {
      name: 'tilde-at-scss',
      enforce: 'pre',
      transform(code, id) {
        if (id.endsWith('.scss') || (id.endsWith('.vue') && code.includes('~@/'))) {
          return code.replace(/~@\//g, '@/')
        }
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@element-plus/icons': '@element-plus/icons-vue',
      'vue-search-highlight': 'vue-search-highlight/dist/vue-search-highlight.common.js',
    },
    extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue'],
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        silenceDeprecations: ['import'],
        loadPaths: [path.resolve(__dirname)],
      },
    },
  },
  base: '/governance/',
})
