/*
 * @Author: chengqiaoli
 * @Date: 2024-07-05 17:31:06
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2025-11-03 14:14:14
 * @Description:
 * @FilePath: \governance\src\main.js
 */
import { createApp } from 'vue'
import { setupElement } from './plugins/element.js'
import { setupAxios } from './plugins/axios.js'
//  reset CSS
import 'normalize.css/normalize.css'
import './assets/iconfont/iconfont.css'
import './assets/fonts/myfonts.css'
import '@/styles/index.scss' // global css

import App from './App.vue'
import '@/utils/global' //全局
import { initRouter } from './router'
import store from './store'
import deepcopy from 'deepcopy/dist/deepcopy.min.js' // 深拷贝工具
import eventBus from './utils/eventBus'
import scrollSelect from './utils/scrollSelect'

import '@/permission' // permission control
// 多进程插件
import components from '@/components/index.js'

import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'

// ------------------------------------------------------------------
// 之前vue2的相关依赖
import Echarts from 'echarts'

import 'echarts-liquidfill'
import '@/styles/echarts-map.scss'

// jsPlumb
import jsPlumb from 'jsplumb'
// form-create
// @form-create/element-ui 3.x supports Vue 3
import formCreate from '@form-create/element-ui'
// htmlToPdf
import htmlToPdf from '@/utils/htmlToPdf'
import { setupIcons } from '@/icons' // icon
import { setupIconCompat } from '@/plugins/icon-compat' // Element UI icon compat

// Wait for router initialization (fetch backend data) before mounting app
initRouter().then(async (router) => {
  const app = createApp(App)

  // Element Plus
  setupElement(app)

  // Axios
  setupAxios(app)

  // Icons
  setupIcons(app)

  // Element UI icon compatibility layer
  setupIconCompat(app)

  // Directives
  app.directive('scroll-select', scrollSelect)

  // Global properties
  app.config.globalProperties.$echarts = Echarts
  app.config.globalProperties.$jsPlumb = jsPlumb.jsPlumb
  app.config.globalProperties.$deepcopy = deepcopy
  app.config.globalProperties.$bus = eventBus
  app.config.devtools = true

  // Router & Store
  app.use(router)
  app.use(store)

  // Plugins (try app.use; some Vue2 plugins may need fallback)
  try { app.use(formCreate) } catch (e) { console.warn('formCreate:', e) }
  app.use(htmlToPdf)
  app.use(components)

  // Store app reference for legacy Vue 2 compat code
  window.__vue_app__ = app

  // Wait for router to be ready before mounting
  await router.isReady()
  app.mount('#app')
})
