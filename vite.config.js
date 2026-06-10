import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import { nodePolyfills } from 'vite-plugin-node-polyfills'
import path from 'path'
import fs from 'fs'

export default defineConfig(({ mode }) => {
  const backendUrl = process.env.VITE_BACKEND_URL || 'http://172.18.60.91:2889'

  return {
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
    server: {
      host: true,
      hmr: {
        overlay: false // 在这里禁用错误遮罩层
      },
      proxy: {
        '/factorygateway': {
          target: backendUrl,
          changeOrigin: true,
          rewrite: (path) => path.replace('/factorygateway', ''),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
        'vue': 'vue/dist/vue.esm-bundler.js',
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
          additionalData: `@use "@/styles/variables.scss" as *;\n@use "@/styles/mixin.scss" as *;\n`,
        },
      },
    },
    optimizeDeps: {
      exclude: ['@antv/matrix-util'],
    },
    base: '/governance/',
    build: {
      rollupOptions: {
        onwarn(warning, warn) {
          if (warning.code === 'CIRCULAR_DEPENDENCY') return
          if (warning.message && warning.message.includes("didn't resolve at build time")) return
          warn(warning)
        },
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/.pnpm')) id = id.replace(/\/node_modules\/\.pnpm\/[^\/]+\/node_modules\//g, '/node_modules/')
            if (id.includes('node_modules/vue')) return 'vue'
            if (id.includes('node_modules/element-plus')) return 'element-plus'
            if (id.includes('node_modules/echarts')) return 'echarts'
            if (id.includes('node_modules/@antv')) return 'antv'
            if (id.includes('node_modules/monaco-editor')) return 'monaco'
            if (id.includes('node_modules/highcharts')) return 'highcharts'
            if (id.includes('node_modules/@form-create')) return 'form-create'
            if (id.includes('node_modules/iview')) return 'iview'
            if (id.includes('node_modules')) return 'vendor'
          },
        },
      },
      chunkSizeWarningLimit: 2000,
    },
  }
})
