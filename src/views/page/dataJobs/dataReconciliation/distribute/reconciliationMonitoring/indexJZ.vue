<template>
  <div class="reconciliation-monitoring">
    <div class="reconciliation-monitoring-inner">
      <reconciliation-monitoring-form
        :filterTableFlag="filterTableFlag"
        @changeData="changeData"
        @filterTable="filterTable"
        @exportData="exportData"
      ></reconciliation-monitoring-form>

      <table-main
        v-if="isTableRender"
        v-loading="loading"
        class="mt-10"
        size="small"
        height="calc(100vh - 255px)"
        :clear-all="clearAll"
        :data="tableData"
        :pageConfig="pageConfig"
        :columns="tableColumns"
        @sortChange="sortChange"
        @pageChange="pageChange"
        @sizeChange="sizeChange"
        @filterChange="filterChange"
      >
        <template slot="row-updateResult" slot-scope="scope">
          <el-tooltip
            v-if="scope.row.updateResult === 0"
            popper-class="update-result-reason"
            :visible-arrow="false"
            placement="left"
            effect="light"
          >
            <div
              style="font-weight: bold; color: red"
              slot="content"
              v-html="scope.row.updateResultReason"
            ></div>
            <span class="orange">
              异常
              <el-icon><el-icon-warning /></el-icon>
            </span>
          </el-tooltip>
          <span v-else-if="scope.row.updateResult === 1">正常</span>
          <span v-else-if="scope.row.updateResult === 2">执行中</span>
          <span v-else-if="scope.row.updateResult === 3">等待执行</span>
        </template>

        <template slot="row-upperTaskState" slot-scope="scope">
          <span v-if="scope.row.upperTaskState === 0" class="orange">
            失败
            <el-icon><el-icon-warning /></el-icon>
          </span>
          <span v-else-if="scope.row.upperTaskState === 1">成功</span>
          <span v-else-if="scope.row.upperTaskState === 2">执行中</span>
          <span v-else-if="scope.row.upperTaskState === 3">等待执行</span>
        </template>

        <template slot="row-underTaskState" slot-scope="scope">
          <span v-if="scope.row.underTaskState === 0" class="orange">
            失败
            <el-icon><el-icon-warning /></el-icon>
          </span>
          <span v-else-if="scope.row.underTaskState === 1">成功</span>
          <span v-else-if="scope.row.underTaskState === 2">执行中</span>
          <span v-else-if="scope.row.underTaskState === 3">等待执行</span>
        </template>

        <template slot="row-settings" slot-scope="scope">
          <!-- <el-link type="primary" :underline="false">详情</el-link>
            <el-divider direction="vertical"></el-divider>-->
          <el-link
            type="primary"
            :test="scope"
            :underline="false"
            @click="goPage(scope.row)"
            >历史</el-link
          >
        </template>
      </table-main>
    </div>
    <table-columns-dialog
      :visible.sync="tableColumnsDialogVisible"
      @change="setTableColumns"
    ></table-columns-dialog>
  </div>
</template>

<script>
import { Warning as ElIconWarning } from '@element-plus/icons'
import { ReconciliationMonitoringForm, TableColumnsDialog } from './components'
import { TableMain } from '@/components/TableMain'
import { TableColumns } from './config/index-config'
import {
  getPageIssueBill,
  getAcceptCity,
  exportIssueStatistics,
} from '@/api/distributeAccount'
import { objClearEmptyData, objectFreeze } from '@/utils/index'
import { formatDateDayjs } from '@/utils/dayjs'
import errorMessage from './mxins/error-message'
export default {
  components: {
    TableMain,
    TableColumnsDialog,
    ReconciliationMonitoringForm,
    ElIconWarning,
  },
  name: 'reconciliationMonitoring',
  mixins: [errorMessage],
  data() {
    return {
      form: {}, // 接收表单搜索的条件，数据为0时不传
      sort: {}, // 接收表格排序字段，数据为0时传
      filter: {}, // 接收表格筛选条件，数据为0时传
      params: {
        sortFiled: 'checkTime',
        sortType: 'desc',
      }, // 接收表格筛选条件，为0是要传
      pageConfig: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 40],
        total: 0,
      }, // 页脚数据
      tableData: [], // 表格数据
      tableColumns: [], // 表格配置数据
      tableColumnsDialogVisible: false, // 筛选器功能
      isTableRender: false, // table 重新刷新
      loading: false, // 加载标志
      tableTimer: null, // setTimeout
      filterTableFlag: true, // true 没过滤过
      diffHeight: 265, //calc(100vh - 265px)
      exportLoading: false, // 导出中判断值
      defaultDate: [new Date(), new Date()], // 默认日期
      daetIsChange: true, // 日期是否已改变
      clearAll: true, // 重置
    }
  },
  created() {
    this.initTableColumns()
    this._getAcceptCity()
  },
  methods: {
    /**
     * @description 获取表单的数据
     * @param {Object} data 表单值
     */
    changeData(data, type) {
      if (type === 'reset') {
        this.sort = {}
        this.filter = {}
        this.clearAll = true
      }
      this.pageConfig.pageNo = 1
      this.form = data
      this.daetIsChange = false
      this._getPageIssueBill()
    },
    /**
     * @description 导出
     */
    exportData() {
      if (this.exportLoading) {
        return this.$message.warning('数据下发对账监控正在导出中，请稍候！')
      }
      this._exportIssueStatistics()
    },
    /**
     * @description 显示表格过滤字段弹窗
     */
    filterTable() {
      this.tableColumnsDialogVisible = true
    },
    /**
     * @description 初始化table表格字段
     */
    initTableColumns() {
      const localColumns = window.localStorage.getItem('IssueBillTableColumns')
      let filterColumns = TableColumns
      const columns = localColumns ? JSON.parse(localColumns) : []

      if (columns.length > 0) {
        const columns = JSON.parse(localColumns)
        const arr = TableColumns.filter((item) => columns.includes(item.prop))
        filterColumns = arr
      } else {
        filterColumns = TableColumns
      }

      this.tableColumns = objectFreeze(filterColumns)
      this.isTableRender = true
      this.filterTableFlag = filterColumns.length === TableColumns.length
    },
    /**
     * @description 获取数据
     */
    setTableColumns(columns) {
      this.isTableRender = false
      const filterColumns = []
      columns.forEach((item) => {
        if (item.checked || item.disabled) {
          const obj = TableColumns.find((t) => t.prop === item.prop)
          filterColumns.push(obj)
        }
      })
      this.tableColumns = objectFreeze(filterColumns)
      this.filterTableFlag = TableColumns.length === filterColumns.length
      this.tableTimer && clearTimeout(this.tableTimer)
      this.tableTimer = setTimeout(() => {
        this.isTableRender = true
      }, 200)
    },
    /**
     * @description 打开历史比对页面
     * @param {Object} row 对账某行值
     */
    goPage(row) {
      const { checkTime, relatedId } = row
      this.$router.push({
        name: 'historicalComparisonAnalysis',
        query: {
          checkTime,
          relatedId,
        },
      })
    },
    /**
     * @description 表格筛选 过滤字段
     * @param {Object} filters 过滤字段值
     */
    filterChange(filters) {
      if (filters) {
        const key = Object.keys(filters)[0]
        const value =
          filters[key] && filters[key].length ? filters[key].join(',') : ''
        let data = { [key]: value }
        if (key === 'baseTime') {
          data = { isExceptionJob: value }
        }
        this.filter = {
          ...this.filter,
          ...data,
        }
        this.pageConfig.pageNo = 1
        this._getPageIssueBill()
      }
    },
    /**
     * @description 表格排序，默认checkTime-账单日期
     * @param {Object} sort 表格自定义排序返回的对象，order,prop
     */
    sortChange(sort) {
      if (sort) {
        const sortType = sort.order === 'ascending' ? 'asc' : 'desc'
        const sortFiled = !sort.order ? 'checkTime' : sort.prop
        const data = { sortFiled, sortType }
        this.sort = data
        this.pageConfig.pageNo = 1
        this._getPageIssueBill()
      }
    },
    /**
     * @description 分页改变
     * @param {Object} size
     */
    sizeChange(size) {
      this.pageConfig.limit = size
      this._getPageIssueBill()
    },
    /**
     * @description 分页改变
     * @param {Number} page
     */
    pageChange(page) {
      this.pageConfig.pageNo = page
      this._getPageIssueBill()
    },
    /**
     * @description 设置默认日期
     */
    getDate() {
      const [startTime, endTime] = this.defaultDate
      const format = 'YYYY-MM-DD'
      return {
        startTime: formatDateDayjs(startTime, format),
        endTime: formatDateDayjs(endTime, format),
      }
    },
    /**
     * @description 合并请求参数
     */
    getParams() {
      const { limit: pageSize, pageNo: pageNum } = this.pageConfig
      const form = objClearEmptyData(this.form)
      const filter = objClearEmptyData(this.filter, true)
      const mergeData = {
        ...this.params,
        ...this.sort,
        ...filter,
        ...form,
        pageSize,
        pageNum,
      }
      if (this.daetIsChange) {
        const { startTime, endTime } = this.getDate()
        mergeData.startTime = startTime
        mergeData.endTime = endTime
      }
      return mergeData
    },
    /**
     * @description 获取对账数据
     */
    _getPageIssueBill() {
      this.loading = true
      const params = this.getParams()
      getPageIssueBill(params)
        .then((res) => {
          if (res.status === 0) return this._showEorrMessage(res.message)
          if (res && res.data) {
            const { total, rows } = res.data
            this.tableData = rows
            this.pageConfig.total = total
          }
        })
        .catch((err) => {
          this._showEorrMessage(err.message)
        })
        .finally(() => {
          this.loading = false
          this.clearAll = false
        })
    },
    /**
     * 获取数据接收方过滤项
     */
    _getAcceptCity() {
      this.loading = true
      getAcceptCity({})
        .then((res) => {
          if (res.status === 0) return this._showEorrMessage(res.message)
          const result = res.data || []
          const filters = result.map((item) => {
            return {
              text: item,
              value: item,
            }
          })
          this.tableColumns.find((item) => {
            if (item.prop === 'acceptCity') {
              item.filters = filters
            }
          })
        })
        .catch((err) => {
          this._showEorrMessage(err.message)
        })
        .finally(() => {
          this._getPageIssueBill()
        })
    },
    /**
     * 导出
     */
    _exportIssueStatistics() {
      this.exportLoading = true
      const params = this.getParams()
      exportIssueStatistics(params)
        .then((res) => {
          const blob = new Blob([res], {
            type: 'application/binary;charset=utf-8',
          })
          this.downLoad(blob, '数据下发对账监控.xlsx')
        })
        .catch((err) => {
          this._showEorrMessage(err.message)
        })
        .finally(() => {
          this.exportLoading = false
        })
    },
    /**
     * 下载
     */
    downLoad(blob, downloadName) {
      let url = window.URL.createObjectURL(blob)
      let link = document.createElement('a')
      link.style.display = 'none'
      link.href = url
      link.setAttribute('download', downloadName)
      document.body.appendChild(link)
      link.click()
      link.remove()
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/main-content';
.reconciliation-monitoring {
  @include content;
  &-inner {
    @include contentInner;
    .mt-10 {
      margin-top: 10px;
    }
  }
}
</style>
