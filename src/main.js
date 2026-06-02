/*
 * @Author: chengqiaoli
 * @Date: 2024-07-05 17:31:06
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2025-11-03 14:14:14
 * @Description:
 * @FilePath: \governance\src\main.js
 */
import Vue from 'vue'
import './plugins/element.js'
//  reset CSS
import 'normalize.css/normalize.css'
import './assets/iconfont/iconfont.css'
import './assets/fonts/myfonts.css'
import '@/styles/index.scss' // global css

import App from './App.vue'
import '@/utils/global' //全局
import router from './router'
import store from './store'
import './plugins/axios'
import deepcopy from 'deepcopy/dist/deepcopy.min.js' // 深拷贝工具
import eventBus from './utils/eventBus'
import scrollSelect from './utils/scrollSelect'

import '@/permission' // permission control
// 多进程插件
import webWorker from 'vue-worker'
import components from '@/components/index.js'

import VueQuillEditor from 'vue-quill-editor'

import VueClipboard from 'vue-clipboard2'
Vue.use(VueClipboard)

// ------------------------------------------------------------------
// 之前vue2的相关依赖
import Echarts from 'echarts'
import swiper from 'vue-awesome-swiper'
import 'swiper/dist/css/swiper.css'

Vue.use(swiper)
Vue.prototype.$echarts = Echarts
import 'echarts-liquidfill'
import '@/styles/echarts-map.scss'

// jsPlumb
import jsPlumb from 'jsplumb'
Vue.prototype.$jsPlumb = jsPlumb.jsPlumb
// form-create
import formCreate from '@form-create/element-ui'
Vue.use(formCreate)
// htmlToPdf
import htmlToPdf from '@/utils/htmlToPdf'
Vue.use(htmlToPdf)

const install = function (Vue) {
  Vue.directive('scroll-select', scrollSelect)
}

window['scroll-select'] = scrollSelect
Vue.use(install)

scrollSelect.install = install
export default scrollSelect

Vue.config.productionTip = false
Vue.prototype.$deepcopy = deepcopy
Vue.prototype.$bus = eventBus
Vue.use(webWorker)
Vue.use(components)
Vue.use(VueQuillEditor /* { default global options } */)
Vue.config.devtools = true

import '@/icons' // icon
//function stop() {
//  return false;
//}
//document.oncontextmenu = stop;
new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount('#app')
