<template>
  <div class="data-reconcilition">
    <div class="data-reconcilition-inner">
      <data-form
        :default-data="defaultFormData"
        :filterTableFlag="filterTableFlag"
        @updateValue="updateValueByForm"
        @btnClick="handleClickByForm"
      ></data-form>
      <el-table
        stripe
        class="table-lined multiple-table"
        ref="multipleTable"
        tooltip-effect="light"
        style="width: 100%"
        height="calc(100vh - 255px)"
        align="center"
        header-align="center"
        v-loading="loading"
        :data="tableData"
        @sort-change="sortChange"
        @filter-change="filterChange"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          key="index"
          width="55"
          align="center"
          type="selection"
        ></el-table-column>
        <el-table-column
          prop="dataResourceName"
          label="数据资源名称"
          width="155"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="dataResourceId"
          label="数据资源标识"
          column-key="dataResourceId"
          width="155"
          sortable="custom"
          align="center"
        ></el-table-column>
        <!--filterOptions.DataOrgOptions-->
        <el-table-column
          prop="dataOrg"
          label="数据来源"
          width="120"
          align="center"
          column-key="dataOrg"
          :filters="dataOrgFilters"
        ></el-table-column>

        <el-table-column label="数据提供方">
          <el-table-column
            prop="proBillCreateTimeStr"
            label="账单生成时间"
            width="160"
            column-key="proBillCreateTime"
            sortable="custom"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="proBillRecordsNum"
            label="数据条数"
            align="center"
          >
            <template #default="scope">
              <span
                :class="
                  getClassName(
                    scope.row.proBillRecordsNum,
                    scope.row.accBillRecordsNum
                  )
                "
                >{{ scope.row.proBillRecordsNum }}</span
              >
            </template>
          </el-table-column>
          <el-table-column
            prop="proBillRecordsSize"
            label="数据大小"
            align="center"
          >
            <template #default="scope">
              <span
                :class="
                  getClassName(
                    scope.row.proBillRecordsSize,
                    scope.row.accBillRecordsSize
                  )
                "
                >{{ scope.row.proBillRecordsSize }}</span
              >
            </template>
          </el-table-column>
        </el-table-column>
        <el-table-column label="数据接入方">
          <el-table-column
            prop="acceptorBillCreateTimeStr"
            label="账单生成时间"
            sortable="custom"
            width="160"
            column-key="acceptorBillCreateTime"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="accBillRecordsNum"
            label="数据条数"
            align="center"
          >
            <template #default="scope">
              <span
                :class="
                  getClassName(
                    scope.row.proBillRecordsNum,
                    scope.row.accBillRecordsNum
                  )
                "
                >{{ scope.row.accBillRecordsNum }}</span
              >
            </template>
          </el-table-column>
          <el-table-column
            prop="accBillRecordsSize"
            label="数据大小"
            align="center"
          >
            <template #default="scope">
              <span
                :class="
                  getClassName(
                    scope.row.proBillRecordsSize,
                    scope.row.accBillRecordsSize
                  )
                "
                >{{ scope.row.accBillRecordsSize }}</span
              >
            </template>
          </el-table-column>
        </el-table-column>
        <el-table-column
          prop="fingerPrintResult"
          label="数据指纹"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="billState"
          label="对账状态"
          align="center"
          width="120"
          column-key="billState"
          :filters="filterOptions.BillStateOptions"
        >
          <template #default="scope">
            <span
              v-html="
                renderTableItem(
                  scope.row.billState,
                  filterOptions.BillStateOptions
                )
              "
            ></span>
          </template>
        </el-table-column>
        <el-table-column
          prop="accTimeStr"
          label="对账时间"
          sortable="custom"
          width="160"
          column-key="accTime"
          align="center"
        >
          <template #default="scope">{{
            scope.row.accTimeStr || '-'
          }}</template>
        </el-table-column>
        <el-table-column
          prop="accMethod"
          label="对账方法"
          align="center"
          width="120"
          column-key="accMethod"
          :filters="filterOptions.AccMethodOptions"
        >
          <template #default="scope">{{
            filterMap.AccMethodMap[scope.row.accMethod]
          }}</template>
        </el-table-column>
        <el-table-column
          prop="alarmStatus"
          label="告警状态"
          align="center"
          width="120"
          column-key="alarmStatus"
          :filters="filterOptions.AlarmLevelOptions"
        >
          <template #default="scope">
            <span
              v-if="filterMap.AlarmStatusMap[scope.row.alarmStatus]"
              :class="filterMap.AlarmStatusMap[scope.row.alarmStatus].className"
              >{{
                filterMap.AlarmStatusMap[scope.row.alarmStatus].label || '-'
              }}</span
            >
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="reportBillNo"
          label="关联重报账单"
          align="center"
          width="140"
          column-key="isReportBill"
          :filters="filterOptions.ReportBillOptions"
        >
          <template #default="scope">
            <el-link
              type="primary"
              v-if="scope.row.reportBillNo"
              :test="scope"
              :underline="false"
              @click="openDialog(scope.row, 'reportBillDialogVisible')"
              >查看</el-link
            >
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="updateTimeStr"
          label="更新时间"
          width="160"
          align="center"
        ></el-table-column>
        <el-table-column
          fixed="right"
          prop="setting"
          label="操作"
          align="center"
        >
          <template #default="scope">
            <el-link
              type="primary"
              :test="scope"
              :underline="false"
              @click="openDialog(scope.row, 'detailDialogVisible')"
              >对账详情</el-link
            >
          </template>
        </el-table-column>
        <template #empty>
          <el-empty :image-size="300" :image="emptyImage"></el-empty>
        </template>
      </el-table>
      <el-pagination
        v-if="pageConfig.total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        style="text-align: right; margin: 20px 0"
        :current-page="pageConfig.pageNo"
        :page-size="pageConfig.limit"
        :page-sizes="pageConfig.sizes"
        :total="pageConfig.total"
        layout="total, sizes, prev, pager, next, jumper"
      ></el-pagination>
    </div>

    <!--关联重报账单信息弹窗-->
    <report-bill-dialog
      :dialog-config="reportBillDialogConfig"
      :visible="reportBillDialogVisible"
      :current-row="currentRow"
      @close="handleCloseDialog"
    ></report-bill-dialog>

    <!--对账详情弹窗-->
    <detail-dialog
      :dialog-config="detailDialogConfig"
      :visible="detailDialogVisible"
      :current-row="currentRow"
      @close="handleCloseDialog"
    ></detail-dialog>

    <!--销账弹窗-->
    <confirm-dialog
      :visible="confirmDialogVisible"
      :selection-data="selectionData"
      @close="handleCloseDialog"
    ></confirm-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  DataForm,
  ConfirmDialog,
  ReportBillDialog,
  DetailDialog,
  CustomText,
} from './components/index'
import { TableColumnsDialog } from '@/components/TableColumnsDialog'
import {
  TableColumns,
  AccMethodOptions,
  AlarmLevelOptions,
  BillStateOptions,
  ReportBillOptions,
  DataOrgOptions,
  setOptionsText,
} from './config'
import {
  getBillList,
  getDataOrgFromBill,
} from '@/api/dataJob/dataReconciliation'
import { objClearEmptyData, objectFreeze } from '@/utils/index'
import commonMessage from '@/mixins/common-message'
import { parseTime } from '@/utils/index'

const startNum = new Date().getTime() - 3600 * 1000 * 24 * 7
const endNum = new Date().getTime()

const timeBegin = parseTime(startNum, '{y}-{m}-{d}')
const timeEnd = parseTime(endNum, '{y}-{m}-{d}')

const MAP = {
  AccMethodMap: {
    dsdz: '定时对账',
    pddzdb: '盘点对账（单边）',
    pddzsb: '盘点对账（双边）',
  },
  AlarmStatusMap: {
    serious: {
      label: '严重',
      className: 'row-item-warn',
    },
    warn: {
      label: '警告',
      className: 'row-item-error',
    },
    common: {
      label: '一般',
      className: 'row-item-info',
    },
  },
}

const OPTIONS = {
  AccMethodOptions: setOptionsText(AccMethodOptions),
  AlarmLevelOptions: setOptionsText(AlarmLevelOptions),
  BillStateOptions: setOptionsText(BillStateOptions),
  ReportBillOptions: setOptionsText(ReportBillOptions),
  DataOrgOptions: setOptionsText(DataOrgOptions),
}

export default {
  name: 'dataReconcilitionItem',
  components: {
    DataForm,
    CustomText,
    DetailDialog,
    ConfirmDialog,
    ReportBillDialog,
    TableColumnsDialog,
  },
  mixins: [commonMessage],
  computed: {},
  data() {
    return {
      form: {
        searchType: 'all',
        timeBegin, // 开始日期
        timeEnd, // 结束日期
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
      confirmDialogVisible: false,
      reportBillDialogVisible: false,
      detailDialogVisible: false,
      detailDialogConfig: {},
      detailData: {},
      selectionData: [],
      reportBillDialogConfig: {},
      currentRow: {}, // 点击选中的行数据
      filterOptions: objectFreeze(OPTIONS),
      filterMap: objectFreeze(MAP),
      emptyImage: getImageUrl('@/assets/image/nodata.png'),
      defaultFormData: {},
      dataOrgFilters: [],
    }
  },
  created() {
    this.initTableColumns(this.form)
    this.initQeruyData()
    this._getDataOrg()
  },
  activated() {
    this.initQeruyData()
  },
  methods: {
    /**
     * @description url中有参数初始化数据
     */
    initQeruyData() {
      const { query } = this.$route
      const { accMethod, searchType, searchVal } = query
      if (accMethod && searchType) {
        const data = {
          accType: accMethod,
          searchType,
          searchVal,
          timeBegin, // 开始日期
          timeEnd, // 结束日期
        }
        this.updateValueByForm(data)
        this.defaultFormData = data
      } else {
        this.defaultFormData = {
          timeType: 'accCreateTime',
          timeBegin, // 开始日期
          timeEnd, // 结束日期
          searchVal: '', // 检索关键字
          searchType: 'all',
        }
      }
    },
    /**
     * @description 设置表格columns
     * @param {Object} data 表单值
     */
    getTableColumns(data) {
      this.cTableColumns = objectFreeze(TableColumns)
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
        this.$refs.multipleTable.clearSort()
        this.$refs.multipleTable.clearFilter()
        if (this.$refs.multiplePush) this.$refs.multiplePush.clearSelection()
      }
      this.form = data
      this.pageConfig.pageNo = 1
      this._getData()
    },

    /**
     * @description 销账
     */
    handleClickByForm() {
      if (!this.selectionData.length)
        return this._showEorrMessage('请先选择需要操作的数据', 'warning')
      this.confirmDialogVisible = !this.confirmDialogVisible
    },
    /**
     * @description 是在选中的数据
     */
    handleSelectionChange(val) {
      this.selectionData = val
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
    renderTableItem(val, list) {
      const item = list[val] || {}
      return item.label
        ? `<span class="${item.className}">${item.label}</span>`
        : '-'
    },
    /**
     * @description 判断2个值是否相同，不相同返回class row-item-error
     */
    getClassName(val, val2) {
      return val === val2 ? '' : 'row-item-error'
    },
    /**
     * @description 关闭弹窗
     */
    handleCloseDialog() {
      this.reportBillDialogVisible = false
      this.confirmDialogVisible = false
      this.detailDialogVisible = false
    },
    /**
     * @description 打开弹窗，并赋值
     * @param {Object} row 行数据
     * @param {String} key 弹窗判断值的key
     */
    openDialog(row, key) {
      this[key] = true
      this.currentRow = row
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
        const sortName = !sort.order ? 'sendTime' : sort.prop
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
    /**
     * 获取数据源数据
     */
    async _getDataOrg() {
      this.loading = true
      try {
        const res = await getDataOrgFromBill({})
        const result = res.data || []
        const filters = result.map((item) => {
          return {
            text: item,
            value: item,
          }
        })
        this.dataOrgFilters = filters
      } catch (error) {}
      this._getData()
    },
    async _getData() {
      this.loading = true

      const params = this.getParams()
      console.log(params, 'params===params')

      const mergeParams = {
        timeType: 'accCreateTime', //时间类型:accCreateTime(对账时间)/providerBillTime(数据提供方账单生成时间)/acceptorBillTime(数据接收方账单生成时间)
        searchType: 'all',
        sortName: 'billCreateTime', // 排序字段名称：dataResourceId(数据资源标识)/providerBillNo(数据提供方账单编号)/acceptTime(账单生成时间)/checkTime(对账时间)
        sortOrder: 'desc', // 排序方式:desc/asc
        currentPage: 1, // 当前页
        pageSize: 10, // 页大小
        ...params,
      }
      if (Array.isArray(mergeParams.timeType) && mergeParams.timeType.length) {
        mergeParams.timeType = mergeParams.timeType.join(',')
      }
      delete mergeParams.sortName
      try {
        const res = await getBillList(mergeParams)
        if (res && res.data) {
          const { list, total } = res.data
          this.tableData = list || []
          //this.tableData = [{providerBillNo: 1}]
          this.pageConfig.total = total
        }
      } catch (error) {}
      setTimeout(() => {
        this.loading = false
      }, 100)
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/main-content.scss';
.data-reconcilition {
  @include content;
  &-inner {
    @include contentInner;
    .mt-10 {
      margin-top: 10px;
    }
  }
}
</style>
