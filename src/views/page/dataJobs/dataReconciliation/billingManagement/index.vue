<template>
  <div class="reconciliation-monitoring">
    <div class="reconciliation-monitoring-inner">
      <data-form
        :filterTableFlag="filterTableFlag"
        @updateValue="updateValueByForm"
        @filterTable="filterTableByForm"
      >
      </data-form>
      <table-main
        v-if="isTableRender"
        v-loading="loading"
        class="mt-10"
        size="small"
        height="calc(100vh - 305px)"
        :data="tableData"
        :page-config="pageConfig"
        :columns="tableColumns"
        :clear-all="clearAll"
        @sortChange="sortChange"
        @pageChange="pageChange"
        @sizeChange="sizeChange"
        @filterChange="filterChange"
        @rowItemClick="handleRowItemClick"
      >
      </table-main>
    </div>
    <table-columns-dialog
      :visible.sync="tableColumnsDialogVisible"
      :table-columns="cTableColumns"
      table-columns-key="BillingManagementTableColumns1"
      @updateValue="setTableColumns"
    ></table-columns-dialog>

    <billing-detail-dialog
      :dialog-config="detailDialogConfig"
      :visible="detailDialogVisible"
      :detail-data="detailData"
      @close="handleCloseDetailDialog"
    ></billing-detail-dialog>
  </div>
</template>

<script>
import { DataForm, BillingDetailDialog } from './components/index'
import { TableMain } from '@/components/TableMain'
import { TableColumnsDialog } from '@/components/TableColumnsDialog'
import { AcceptorTableColumns, ProviderTableColumns } from './config'
import {
  getAcceptorBillList,
  getProviderBillList,
  getAccessBillById,
  getProviderBillById,
} from '@/api/dataJob/dataReconciliation'
import { objClearEmptyData, objectFreeze } from '@/utils/index'
import { formatDateDayjs } from '@/utils/dayjs'
import commonMessage from '@/mixins/common-message'

export default {
  name: 'billingManagement',
  components: {
    TableMain,
    DataForm,
    TableColumnsDialog,
    BillingDetailDialog,
  },
  mixins: [commonMessage],
  computed: {
    // 对账单类型：是否是数据接入方对账单
    isAcceptor() {
      return this.form.billType === '2'
    },
    // 默认排序字段
    defaultSortName() {
      //return this.isAcceptor ? 'acceptTime' : 'sendTime';
      return 'sendTime'
    },
  },
  data() {
    return {
      form: {
        billType: '4',
      }, // 接收表单搜索的条件
      sort: {}, // 接收表格排序字段
      filter: {}, // 接收表格筛选条件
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
      cTableColumns: [],
      detailDialogVisible: false,
      detailDialogConfig: {
        title: '对账单详情',
        subTtile: '数据提供方对账单详情',
        width: '800px',
      },
      detailData: {},
      clearAll: true,
    }
  },
  created() {
    this.initTableColumns(this.form)
    this._getData()
  },
  methods: {
    /**
     * @description 设置表格columns billType位2数据接入方对账单
     * @param {Object} data 表单值
     */
    getTableColumns(data) {
      const cTableColumns =
        data.billType === '2' ? AcceptorTableColumns : ProviderTableColumns
      this.cTableColumns = objectFreeze(cTableColumns)
      return this.cTableColumns
    },
    /**
     * @description 获取表单的数据
     * @param {Object} data 表单值
     */
    updateValueByForm(data, type) {
      this.initTableColumns(data)
      if (type === 'reset') {
        this.sort = {}
        this.filter = {}
        this.clearAll = true
      }
      this.form = data
      this.pageConfig.pageNo = 1
      this._getData()
    },
    /**
     * @description 显示表格过滤字段弹窗
     */
    filterTableByForm() {
      this.tableColumnsDialogVisible = true
    },
    /**
     * @description 初始化table表格字段
     */
    initTableColumns(data) {
      if (!data) data = this.form
      //const localColumns = window.localStorage.getItem("BillingManagementTableColumns1");
      const localColumns = ''
      let filterColumns = this.getTableColumns(data)
      if (localColumns) {
        const columns = JSON.parse(localColumns)
        const arr = []
        columns.forEach((item) => {
          if (item.checked || item.disabled) {
            const obj = this.cTableColumns.find((t) => t.prop === item.prop)
            arr.push(obj)
          }
        })
        filterColumns = arr
      }
      this.tableColumns = filterColumns
      this.isTableRender = true
      this.filterTableFlag = filterColumns.length === this.cTableColumns.length
    },
    /**
     * @description 关闭弹窗
     */
    handleCloseDetailDialog() {
      this.detailDialogVisible = false
    },
    /**
     * @description 点击设置详情弹窗，并请求对应的接口获取数据
     * @param {Object} row 表格行数据
     * @param {Object} column 表格配置数据
     */
    async handleRowItemClick({ row, column }) {
      this.detailData = {}
      if (!row[column.prop] || row[column.prop] === '-') return
      const detailTypeMap = {
        providerBillNo: 'provider', // 数据提供方对账单编号
        lastFailBillNo: 'provider', // 上次失败对账单编号
        acceptorBillNo: 'acceptor', // 数据接入方对账单编号
      }
      let detailType = detailTypeMap[column.prop] //'provider';
      // 失败处理
      if (this.isAcceptor && column.prop === 'lastFailBillNo') {
        detailType = 'acceptor'
      }
      const fn =
        detailType === 'acceptor' ? getAccessBillById : getProviderBillById
      this.detailDialogConfig = {
        ...this.detailDialogConfig,
        subTitle: column.label,
        type: detailType,
      }
      const res = await fn({ zdbh: row[column.prop] })
      if (res.success && res.data) this.detailData = res.data
      this.detailDialogVisible = true
    },
    /**
     * @description 获取数据
     * @param {Array} columns 表格配置数据
     */
    setTableColumns(columns) {
      this.isTableRender = false
      const filterColumns = []
      columns.forEach((item) => {
        if (item.checked || item.disabled) {
          const obj = this.cTableColumns.find((t) => t.prop === item.prop)
          filterColumns.push(obj)
        }
      })
      this.tableColumns = objectFreeze(filterColumns)
      this.filterTableFlag = this.cTableColumns.length === filterColumns.length
      this.tableTimer && clearTimeout(this.tableTimer)
      this.tableTimer = setTimeout(() => {
        this.isTableRender = true
      }, 200)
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
        this.filter = {
          ...this.filter,
          ...data,
        }
        this.pageConfig.pageNo = 1
        this._getData()
      }
    },
    /**
     * @description 表格排序，默认checkTime-账单日期
     * @param {Object} sort 表格自定义排序返回的对象，order,prop
     */
    sortChange(sort) {
      if (sort) {
        const sortOrder = sort.order === 'ascending' ? 'asc' : 'desc'
        let sortName = !sort.order ? this.defaultSortName : sort.prop
        if (sortName === 'sendTimeStr') sortName = 'sendTime'
        if (sortName === 'checkTimeStr') sortName = 'checkTime'
        const data = { sortName, sortOrder }
        this.sort = data
        this.pageConfig.pageNo = 1
        this._getData()
      }
    },
    /**
     * @description 分页改变
     * @param {Object} size
     */
    sizeChange(size) {
      this.pageConfig.limit = size
      this._getData()
    },
    /**
     * @description 分页改变
     * @param {Number} page
     */
    pageChange(page) {
      this.pageConfig.pageNo = page
      this._getData()
    },
    /**
     * @description 合并请求参数
     */
    getParams() {
      const { limit: pageSize, pageNo: currentPage } = this.pageConfig
      const form = objClearEmptyData(this.form)
      const filter = objClearEmptyData(this.filter, true)
      const mergeData = {
        ...this.sort,
        ...filter,
        ...form,
        pageSize,
        currentPage,
      }
      return mergeData
    },

    async _getData() {
      this.loading = true
      const params = this.getParams()
      const mergeParams = {
        accType: 'jrsdz',
        checkMethod: 'dsdz',
        searchType: 'all',
        dzzdhj: params.billType,
        //billState: 0, // 对账状态：账单状态（0(未对账).对账成功2.对账失败3.已销账）
        //lastFailBillNo: 'isNotNull', // 上次失败对账单：isNotNull(有值),isNull(没有值)
        sortName: this.defaultSortName, // 排序字段名称：dataResourceId(数据资源标识)/providerBillNo(数据提供方账单编号)/acceptTime(账单生成时间)/checkTime(对账时间)
        sortOrder: 'desc', // 排序方式:desc/asc
        currentPage: 1, // 当前页
        pageSize: 10, // 页大小
        ...params,
      }
      let fn = getProviderBillList
      if (mergeParams.billType === '2') {
        fn = getAcceptorBillList
        delete mergeParams.dzzdhj
      }
      delete mergeParams.billType
      try {
        const res = await fn(mergeParams)
        if (res && res.data) {
          const { list, total } = res.data
          this.tableData = list || []
          //this.tableData = [{providerBillNo: 1}]
          this.pageConfig.total = total
        } else {
          this.tableData = []
        }
      } catch (error) {}
      setTimeout(() => {
        this.loading = false
        this.clearAll = false
      }, 100)
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/main-content.scss';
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
