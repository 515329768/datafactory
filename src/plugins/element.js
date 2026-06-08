/*
 * @Author: your name
 * @Date: 2025-09-18 16:32:55
 * @LastEditTime: 2025-11-04 15:45:02
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \governance\src\plugins\element.js
 */
import ElementPlus from 'element-plus'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/el-message.css'
import 'element-plus/theme-chalk/el-message-box.css'
import 'element-plus/theme-chalk/el-notification.css'
import '@/styles/element-variables.scss'

import { ElMessage as Message } from 'element-plus'
import { isVNode } from 'vue'
function isObject(val) {
  return val !== null && typeof val === 'object' && !Array.isArray(val)
}
// 修改message的默认配置为显示关闭按钮
;['success', 'warning', 'info', 'error'].forEach((type) => {
  Message[type] = (options) => {
    if (isObject(options) && !isVNode(options)) {
      return Message({
        ...options,
        type,
        showClose: true,
      })
    }
    return Message({
      type,
      message: options,
      showClose: true,
    })
  }
})

export function setupElement(app) {
  app.use(ElementPlus, { locale: zhCn })
}
