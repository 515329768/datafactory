/*
 * @Author: chengqiaoli
 * @Date: 2024-08-19 14:01:00
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-08-23 11:01:02
 * @Description:
 * @FilePath: \governance\src\views\page\dataWareHouse\problemBaseManage\problemManage\mixins\dialog.js
 */

export default {
  data() {
    return {
      dataStoreDialogVisible: false,
      dataPushDialogVisible: false,
    }
  },
  methods: {
    openPushDialog() {
      this.dataPushDialogVisible = true
    },
    openStoreDialog() {
      this.dataStoreDialogVisible = true
    },
    handleCloseDialog() {
      this.dataStoreDialogVisible = false
      this.dataPushDialogVisible = false
    },
  },
}
