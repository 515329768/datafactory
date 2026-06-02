const path = require('path')
const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  lintOnSave: false,
  css: {
    loaderOptions: {
      sass: {
        api: 'modern-compiler',
        sassOptions: {
          loadPaths: [__dirname],
        },
      },
    },
  },
  configureWebpack: {
    devtool: 'eval',
    resolve: {
      alias: {
        '@element-plus/icons': '@element-plus/icons-vue',
      },
      fallback: {
        timers: require.resolve('timers-browserify'),
        path: require.resolve('path-browserify'),
        os: require.resolve('os-browserify/browser'),
      },
    },
  },
})
