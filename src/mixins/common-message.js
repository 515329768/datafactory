/*
 * @Author: dingguanfei dingguanfei
 * @Date: 2023-09-12 17:10:15
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-07-10 13:43:26
 * @FilePath: \governance\src\mixins\common-message.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
export default {
  methods: {
    /**
     * @description 报错提示
     * @param {String} message 报错提示
     */
    _showEorrMessage(message = '出错了', type = 'error', duration = 2000) {
      this.$message({
        type,
        message,
        duration,
      })
    },
    /**
     * @description 提示
     * @param {String} message 提示
     */
    _showMessage(message = '提示', type = 'success', duration = 2000) {
      this.$message({
        type,
        message,
        duration,
      })
    },
  },
}
