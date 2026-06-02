/*
 * @Author: chengqiaoli
 * @Date: 2024-08-16 11:07:41
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-10-22 14:43:36
 * @Description:
 * @FilePath: \governance\src\views\page\dataWareHouse\problemBaseManage\problemManage\mixins\filterTable.js
 */
import {
  getDataSourceList,
  getProblemTypeList,
  getProgramTypeEnum,
} from '@/api/dataProblem'

export default {
  data() {
    return {
      dataOrgFilters: [],
      errorCodeFilters: [],
      appIdFilters: [],
    }
  },
  created() {
    this.getDataSourceListFn()
    this.getProblemTypeListFn()
    this.getProgramTypeEnumFn()
  },
  methods: {
    // 问题数据来源列表
    getDataSourceListFn() {
      getDataSourceList({}).then((res) => {
        const arr = res.data || []
        this.dataOrgFilters = arr.map((item) => {
          return {
            text: item.value,
            value: item.value,
          }
        })
      })
    },
    // 问题类型
    getProblemTypeListFn() {
      getProblemTypeList({}).then((res) => {
        const arr = res.data || []
        this.errorCodeFilters = arr.map((item) => {
          return {
            text: item.value,
            value: item.id,
          }
        })
      })
    },
    getProgramTypeEnumFn() {
      getProgramTypeEnum({}).then((res) => {
        const arr = res.data || []
        this.appIdFilters = arr.map((item) => {
          return {
            text: item.value,
            value: item.value,
          }
        })
      })
    },
  },
}
