/*
 * @Author: chengqiaoli
 * @Date: 2024-09-14 10:38:59
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-11-21 17:24:47
 * @Description:
 * @FilePath: \governance\src\views\page\dataJobs\dataReconciliation\deliveryMonitoring\mixins.js
 */
import {
  exportCurrentPage,
  getZJCityInfo,
  getUpdateResultEnum,
} from '@/api/deliveryMonitoring'

export default {
  created() {
    this.getZJCityInfoFn()
    this.getUpdateResultEnumFn()
  },
  data() {
    return {
      exportLoading: false,
      cityFilters: [],
      resultFilters: [],
    }
  },

  methods: {
    getZJCityInfoFn() {
      getZJCityInfo().then((res) => {
        const arr = res.data || []
        const brr = arr.map((item) => {
          return {
            text: item.cityName,
            value: item.cityName,
          }
        })

        this.cityFilters = brr // [{ text: "全部", value: "" }, ...brr];
      })
    },
    getUpdateResultEnumFn() {
      getUpdateResultEnum().then((res) => {
        const arr = res.data || []
        this.resultFilters = arr.map((item) => {
          return {
            text: item.value,
            value: item.id,
          }
        })
      })
    },
    // 导出
    exportFn() {
      this.exportLoading = true
      const params = this.getParams()

      exportCurrentPage(params).then((res) => {
        const blob = new Blob([res], {
          type: 'application/vnd.ms-excel;charset=utf-8',
        })

        const fileName = `实时数据下发监控${new Date().getTime()}.xlsx`
        const elink = document.createElement('a')
        elink.download = fileName
        elink.style.display = 'none'
        elink.href = URL.createObjectURL(blob)
        document.body.appendChild(elink)
        elink.click()
        URL.revokeObjectURL(elink.href)
        document.body.removeChild(elink)
      })
    },
    /**
     * @description 获取表单的数据
     * @param {Object} data 表单值
     */
    updateValueByForm(data) {
      this.sort = {}
      this.filter = {}

      if (this.$refs.multipleTable) {
        this.$refs.multipleTable.clearSort()
        this.$refs.multipleTable.clearFilter()
      }

      this.form = data
      this.pageConfig.pageNo = 1
      this._getData()
    },

    /**
     * @description 判断2个值是否相同，不相同返回class row-item-error
     */
    getClassName(val, val2) {
      return val === val2 ? '' : 'row-item-error'
    },
    /**
     * @description 分页改变
     * @param {Object} size
     */
    handleSizeChange(size) {
      this.pageConfig.limit = size
      this._getData()
    },
    /**
     * @description 分页改变
     * @param {Number} page
     */
    handleCurrentChange(page) {
      this.pageConfig.pageNo = page
      this._getData()
    },
    /**
     * @description 合并请求参数
     */
    getParams() {
      const { limit: pageSize, pageNo } = this.pageConfig
      const mergeData = {
        ...this.form,
        pageSize,
        pageNo,
        ...this.filter,
        ...this.sort,
      }

      return mergeData
    },
  },
}
