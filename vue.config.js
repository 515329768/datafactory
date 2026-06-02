const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  lintOnSave: false,
  configureWebpack: {
    resolve: {
      alias: {
        '@element-plus/icons': '@element-plus/icons-vue',
      },
    },
  },
})
