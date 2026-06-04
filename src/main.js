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
import router from './router'
import store from './store'
import deepcopy from 'deepcopy/dist/deepcopy.min.js' // 深拷贝工具
import eventBus from './utils/eventBus'
import scrollSelect from './utils/scrollSelect'

import '@/permission' // permission control
// 多进程插件
import components from '@/components/index.js'

import VueQuillEditor from 'vue-quill-editor'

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

const app = createApp(App)

// Element Plus
setupElement(app)

// Axios
setupAxios(app)

// Icons
setupIcons(app)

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
try { app.use(VueQuillEditor) } catch (e) { console.warn('VueQuillEditor:', e) }

// Store app reference for legacy Vue 2 compat code
window.__vue_app__ = app

app.mount('#app')
