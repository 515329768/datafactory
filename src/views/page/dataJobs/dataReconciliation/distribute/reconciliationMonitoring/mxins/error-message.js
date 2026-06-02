/*
 * @Author: dingguanfei dingguanfei
 * @Date: 2023-09-12 17:10:15
 * @LastEditors: dingguanfei dingguanfei
 * @LastEditTime: 2023-09-12 17:12:32
 * @FilePath: \governance\src\views\page\distributeAccount\reconciliationMonitoring\error-message.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
export default {
  methods: {
    /**
     * @description 报错提示
     * @param {String} message 报错提示
     */
    _showEorrMessage(message = '出错了') {
      this.$message({
        type: 'error',
        message,
      })
    },
  },
}
