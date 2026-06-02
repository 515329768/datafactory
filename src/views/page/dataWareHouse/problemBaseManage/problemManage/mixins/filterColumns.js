/*
 * @Author: chengqiaoli
 * @Date: 2024-08-19 10:49:43
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-08-19 14:05:35
 * @Description:
 * @FilePath: \governance\src\views\page\dataWareHouse\problemBaseManage\problemManage\mixins\filterColumns.js
 */
import { allColumnList } from '../config'

export default {
  data() {
    return {
      columnList: allColumnList.map((item) => item.value),
      allColumnList,
      columnCheckAll: true,
    }
  },
  created() {
    // this.getColsNameFn();
  },
  computed: {
    isIndeterminate() {
      return (
        this.columnList.length > 0 &&
        this.columnList.length < this.allColumnList.length
      )
    },
  },
  methods: {
    // 表格中字段全选
    getAllSelect(val) {
      this.columnList = val ? this.allColumnList.map((item) => item.value) : []
      this.$nextTick(() => {
        this.$refs.multipleTable && this.$refs.multipleTable.doLayout()
      })
    },
    // 过滤表格中需要显示的字段
    columnShowFilter(value) {
      let checkedCount = value.length
      this.columnCheckAll = checkedCount === this.allColumnList.length

      this.$nextTick(() => {
        this.$refs.multipleTable && this.$refs.multipleTable.doLayout()
      })
    },
    columnShowFilter(value) {
      this.columnCheckAll = value.length === this.columnList.length
      this.isIndeterminate =
        value.length > 0 && value.length < this.columnList.length
      this.$nextTick(() => {
        this.$refs.multipleTable && this.$refs.multipleTable.doLayout()
      })
    },
  },
}
