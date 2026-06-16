<template>
  <div class="report-bill-main">
    <div class="report-bill-content">
      <df-sub-title class="sub-title mt-10" title="数据信息"></df-sub-title>
      <div class="report-info mt-10">
        <div class="info-item">
          <span class="info-item-label">数据资源名称：</span>
          <span class="info-item-value">{{ currentRow.dataResourceName }}</span>
        </div>
        <div class="info-item">
          <span class="info-item-label">数据资源标识：</span>
          <span class="info-item-value">{{ currentRow.dataResourceId }}</span>
        </div>
        <div class="info-item">
          <span class="info-item-label">数据来源：</span>
          <span class="info-item-value">{{ currentRow.dataOrg }}</span>
        </div>
      </div>
      <df-sub-title class="sub-title mt-15" title="重报账单"></df-sub-title>
      <el-table
        stripe
        class="table-lined multiple-table mt-15"
        ref="multipleTable"
        tooltip-effect="light"
        style="width: 100%"
        height="555px"
        align="center"
        header-align="center"
        :data="tableData"
        @sort-change="sortChange"
        @filter-change="filterChange"
        @selection-change="handleSelectionChange"
      >
        <el-table-column label="数据提供方">
          <el-table-column
            prop="proBillCreateTimeStr"
            label="账单生成时间"
            width="160"
            align="center"
          >
          </el-table-column>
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
            width="160"
            align="center"
          >
          </el-table-column>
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
        >
        </el-table-column>
        <el-table-column
          prop="accResult"
          label="对账状态"
          align="center"
          width="120"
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
          width="160"
          align="center"
        >
          <template #default="scope">
            {{ scope.row.accTimeStr || '-' }}
          </template>
        </el-table-column>
        <el-table-column
          prop="accMethod"
          label="对账方法"
          align="center"
          width="120"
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
        >
          <template #default="scope">
            <span
              v-if="filterMap.AlarmStatusMap[scope.row.alarmStatus]"
              :class="filterMap.AlarmStatusMap[scope.row.alarmStatus].className"
            >
              {{
                filterMap.AlarmStatusMap[scope.row.alarmStatus].label || '-'
              }}</span
            >
            <span v-else>'-'</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="reportBillNo"
          label="关联重报账单"
          align="center"
          width="140"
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
        >
        </el-table-column>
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
      >
      </el-pagination>
    </div>
    <!--关联重报账单信息弹窗-->
    <!-- <report-bill-dialog
        :dialog-config="reportBillDialogConfig"
        :visible="reportBillDialogVisible"
        :current-row="dialogCurrentRow"
        @close="handleCloseDialog"
      ></report-bill-dialog> -->

    <!--对账详情弹窗-->
    <detail-dialog
      :dialog-config="detailDialogConfig"
      :visible="detailDialogVisible"
      :current-row="dialogCurrentRow"
      @close="handleCloseDialog"
    ></detail-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { DfBaseDialog } from '@/components/df-base-dialog'
import { DfSubTitle } from '@/components/df-sub-title'
import ConfirmDialog from './ConfirmDialog.vue'
//import ReportBillDialog from './ReportBillDialog.vue';
import DetailDialog from './DetailDialog.vue'
import CustomText from './CustomText.vue'
import {
  TableColumns,
  AccMethodOptions,
  AlarmLevelOptions,
  BillStateOptions,
  ReportBillOptions,
  DataOrgOptions,
  setOptionsText,
} from '../config'
import { getBillList, cancelBill } from '@/api/dataJob/dataReconciliation'
import { objClearEmptyData, objectFreeze } from '@/utils/index'
import { formatDateDayjs } from '@/utils/dayjs'
import commonMessage from '@/mixins/common-message'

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
  name: 'ReportBillDialog',
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    dialogConfig: {
      type: Object,
      default: () => ({}),
    },
    currentRow: {
      type: Object,
      default: () => ({}),
    },
  },
  components: {
    DfSubTitle,
    DfBaseDialog,
    CustomText,
    DetailDialog,
    ConfirmDialog,
    //ReportBillDialog,
  },
  mixins: [commonMessage],
  computed: {},
  watch: {
    visible(val) {
      console.log(val, 'visible')
    },
  },
  created() {
    this._getData()
  },
  data() {
    return {
      dialogVisible: false,
      form: {}, // 接收表单搜索的条件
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
      dialogCurrentRow: {}, // 点击选中的行数据
      filterOptions: objectFreeze(OPTIONS),
      filterMap: objectFreeze(MAP),
      reportBillDialogvisible: false,
      emptyImage: getImageUrl('@/assets/image/nodata.png'),
    }
  },
  methods: {
    handleClose() {
      this.$emit('close')
    },
    handleSubmit() {
      this.$confirm('是否手动销账?', '温馨提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this._cancelBill()
        })
        .catch(() => {})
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
      if (type === 'reset') {
        this.sort = {}
        this.filter = {}
        this.$refs.multipleTable.clearSort()
        this.$refs.multipleTable.clearFilter()
        if (this.$refs.multiplePush) this.$refs.multiplePush.clearSelection()
        //this.clearAll = true;
      }
      this.form = data
      this.pageConfig.pageNo = 1
      this.form = data
      this._getData()
    },
    /**
     * @description 显示表格过滤字段弹窗
     */
    filterTableByForm() {
      this.tableColumnsDialogVisible = true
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
      console.log(val)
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
      if (!item.label) return '-'
      return `<span class="${item.className}">${item.label}</span>`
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
      this.dialogCurrentRow = row
    },
    /**
     * @description 销账方法
     */
    _cancelBill() {
      const { acceptorBillNo } = this.currentRow
      const params = {
        accBillNos: acceptorBillNo,
      }
      cancelBill(params)
        .then((res) => {
          this.handleClose()
          this._showMessage('销账成功！')
        })
        .catch((err) => {})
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
        this.filter = data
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
    //searchType=acceptorBillNo&searchVal=[reportBillNo字段]
    async _getData() {
      this.loading = true
      const params = this.getParams()
      const { reportBillNo } = this.currentRow
      const mergeParams = {
        timeType: 'accCreateTime', //时间类型:accCreateTime(对账时间)/providerBillTime(数据提供方账单生成时间)/acceptorBillTime(数据接收方账单生成时间)
        searchType: 'acceptorBillNo',
        sortName: 'billCreateTime', // 排序字段名称：dataResourceId(数据资源标识)/providerBillNo(数据提供方账单编号)/acceptTime(账单生成时间)/checkTime(对账时间)
        sortOrder: 'desc', // 排序方式:desc/asc
        currentPage: 1, // 当前页
        pageSize: 10, // 页大小
        ...params,
        searchVal: 'reportBillNo',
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
.report-bill-content {
  .report-info {
    display: flex;
    padding-left: 40px;
    padding-bottom: 15px;
    border-bottom: 1px solid #ddd;
    .info-item {
      margin-right: 15px;
      &-label {
        font-weight: bold;
      }
    }
  }
  .mt-10 {
    margin-top: 10px;
  }
  .mt-15 {
    margin-top: 15px;
  }
}
</style>
