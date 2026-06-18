<template>
  <el-card
    class="billing-alarm-card"
    shadow="never"
    :style="{ height: scrollerHeight }"
  >
    <div class="content">
      <div>
        <div>
          <el-form :inline="true" ref="form" :model="queryForm" size="small">
            <el-form-item label="数据时间：">
              <el-date-picker
                :shortcuts="pickerOptions && pickerOptions.shortcuts"
                :disabled-date="pickerOptions && pickerOptions.disabledDate"
                :cell-class-name="pickerOptions && pickerOptions.cellClassName"
                class="datePicker"
                size="small"
                v-model="queryForm.dataTime"
                type="date"
                value-format="yyyy-MM-dd"
                :clearable="false"
                @change="initSearch"
                @focus="getExistsLinkBillDatesFn"
              ></el-date-picker>
            </el-form-item>
            <el-form-item>
              <el-input
                v-model="queryForm.dataName"
                size="small"
                :prefix-icon="ElIconSearch"
                placeholder="请输入数据名称关键字"
                class="search-input"
                @keyup.enter.native="initSearch"
                clearable
              ></el-input>
              <el-button
                type="primary"
                :icon="ElIconSearch"
                size="small"
                @click="initSearch()"
                style="float: right; outline: 0"
                :disabled="disabledQuery"
                >搜索</el-button
              >
            </el-form-item>
          </el-form>
        </div>
        <el-table
          ref="statisticsTable"
          :data="billStatisticsData"
          tooltip-effect="light"
          size="small"
          v-loading="loading"
          style="width: 100%; overflow-y: auto"
          border
          :height="scrollerHeight - 230"
          @filter-change="filterChangeTable"
          highlight-current-row
          @sort-change="sortChangeTable"
        >
          <el-table-column align="center" label>
            <el-table-column
              prop="resourceName"
              align="center"
              label="数据名"
              min-width="120"
              sortable="custom"
              show-overflow-tooltip
            ></el-table-column>
          </el-table-column>
          <el-table-column align="center" label="数据接入">
            <el-table-column
              prop="accessAcceptorPre"
              align="center"
              label="昨天接入"
              min-width="120"
              sortable="custom"
              show-overflow-tooltip
            >
              <template scope="scope">
                <span
                  v-if="
                    !scope.row.accessAcceptorPre &&
                    scope.row.accessAcceptorPre != 0
                  "
                  >-</span
                >
                <span v-else>{{ scope.row.accessAcceptorPre }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="accessAcceptor"
              align="center"
              label="当天接入"
              min-width="120"
              sortable="custom"
              show-overflow-tooltip
            >
              <template scope="scope">
                <span
                  v-if="
                    !scope.row.accessAcceptor && scope.row.accessAcceptor != 0
                  "
                  >-</span
                >
                <span v-else>{{ scope.row.accessAcceptor }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="accessSamePeriod"
              align="center"
              label="同比(%)"
              min-width="100"
              sortable="custom"
              show-overflow-tooltip
            >
              <template scope="scope">
                <span v-if="!scope.row.accessSamePeriod">-</span>
                <span v-else>{{ scope.row.accessSamePeriod }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="accessProvider"
              align="center"
              label="输出"
              min-width="100"
              sortable="custom"
              show-overflow-tooltip
            >
              <template scope="scope">
                <span
                  v-if="
                    !scope.row.accessProvider && scope.row.accessProvider != 0
                  "
                  >-</span
                >
                <span v-else>{{ scope.row.accessProvider }}</span>
              </template>
            </el-table-column>
          </el-table-column>
          <el-table-column align="center" label="数据处理">
            <el-table-column
              prop="sourceId"
              align="center"
              label="来源协议"
              min-width="130"
              show-overflow-tooltip
            >
            </el-table-column>

            <el-table-column
              prop="standardAcceptor"
              align="center"
              label="输入"
              min-width="100"
              sortable="custom"
              show-overflow-tooltip
            >
              <template scope="scope">
                <span
                  v-if="
                    !scope.row.standardAcceptor &&
                    scope.row.standardAcceptor != 0
                  "
                  >-</span
                >
                <span v-else>{{ scope.row.standardAcceptor }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="standardChainRatio"
              align="center"
              label="环比(%)"
              min-width="100"
              sortable="custom"
              show-overflow-tooltip
            >
              <template scope="scope">
                <span v-if="!scope.row.standardChainRatio">-</span>
                <span v-else>{{ scope.row.standardChainRatio }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="standardProvider"
              align="center"
              label="输出"
              min-width="100"
              sortable="custom"
              show-overflow-tooltip
            >
              <template scope="scope">
                <span
                  v-if="
                    !scope.row.standardProvider &&
                    scope.row.standardProvider != 0
                  "
                  >-</span
                >
                <span v-else>{{ scope.row.standardProvider }}</span>
              </template>
            </el-table-column>
            <el-table-column align="center" label="对账详情">
              <template #default="scope">
                <i
                  @click="reconcileationDetail(scope.row, 'standardization')"
                  class="check-bill"
                ></i>
              </template>
            </el-table-column>
            <el-table-column
              prop="resourceId"
              align="center"
              label="目标协议"
              min-width="130"
              show-overflow-tooltip
            >
            </el-table-column>
          </el-table-column>
          <el-table-column align="center" label="数据入库">
            <el-table-column
              prop="storageAcceptor"
              align="center"
              label="输入"
              min-width="100"
              sortable="custom"
              show-overflow-tooltip
            >
              <template scope="scope">
                <span
                  v-if="
                    !scope.row.storageAcceptor && scope.row.storageAcceptor != 0
                  "
                  >-</span
                >
                <span v-else>{{ scope.row.storageAcceptor }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="storageChainRatio"
              align="center"
              label="环比(%)"
              min-width="100"
              sortable="custom"
              show-overflow-tooltip
            >
              <template scope="scope">
                <span v-if="!scope.row.storageChainRatio">-</span>
                <span v-else>{{ scope.row.storageChainRatio }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="storageProvider"
              align="center"
              label="入库"
              min-width="80"
              sortable="custom"
              show-overflow-tooltip
            >
              <template scope="scope">
                <span
                  v-if="
                    !scope.row.storageProvider && scope.row.storageProvider != 0
                  "
                  >-</span
                >
                <span v-else>{{ scope.row.storageProvider }}</span>
              </template>
            </el-table-column>
            <el-table-column align="center" label="对账详情">
              <template #default="scope">
                <i
                  @click="reconcileationDetail(scope.row, 'storage')"
                  class="check-bill"
                ></i>
              </template>
            </el-table-column>

            <el-table-column
              prop="storageType"
              align="center"
              label="存储类型"
              min-width="80"
              show-overflow-tooltip
            >
              <template scope="scope">
                <span>{{ storageMap[scope.row.storageType] }}</span>
              </template>
            </el-table-column>
          </el-table-column>

          <el-table-column align="center" label>
            <el-table-column
              prop="alarmState"
              align="center"
              label="告警状态"
              column-key="alarmState"
              :filters="[
                { text: '正常', value: 1 },
                { text: '异常', value: 2 },
              ]"
              :filter-method="() => true"
              :filter-multiple="false"
              filter-placement="bottom-end"
              min-width="90"
            >
              <template scope="scope">
                <span v-if="scope.row.alarmState == 1" class="fc-green"
                  >正常</span
                >
                <span v-else class="fc-red">异常</span>
              </template>
            </el-table-column>
          </el-table-column>
          <el-table-column align="center" label>
            <el-table-column
              prop="dataTime"
              align="center"
              label="数据时间"
              min-width="100"
              show-overflow-tooltip
            >
            </el-table-column>
          </el-table-column>
          <el-table-column align="center" label>
            <el-table-column
              prop="statisticTime"
              align="center"
              label="更新时间"
              min-width="100"
              show-overflow-tooltip
            ></el-table-column>
          </el-table-column>
          <el-table-column align="center" label>
            <el-table-column align="center" label="数据统计">
              <template #default="scope">
                <img
                  src="../../../assets/image/icon-view-chart.png"
                  style="
                    vertical-align: middle;
                    margin-bottom: 2px;
                    cursor: pointer;
                  "
                  @click="viewChart(scope.row)"
                />
              </template>
            </el-table-column>
          </el-table-column>
          <template #empty>
            <el-empty
              :image-size="300"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </template>
        </el-table>

        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          style="text-align: right; margin: 10px 0"
          :current-page="pageDetail.pageNo"
          :page-size="pageDetail.limit"
          :page-sizes="pageDetail.sizes"
          :total="pageDetail.total"
          layout="total, sizes,prev, pager, next, jumper"
        ></el-pagination>
      </div>
      <!-- 配置页面-->
      <el-dialog
        class="settingDialog"
        :title="formTitle"
        v-model="dialogFormVisible"
        v-if="dialogFormVisible"
        width="60%"
        :close-on-click-modal="false"
        :modal-append-to-body="false"
      >
        <billAlarmSetting
          ref="billAlarmSetting"
          :isPrivate="true"
          :resourceId="resourceId"
          v-on:closeSettingDialog="closeSettingDialog"
        ></billAlarmSetting>
      </el-dialog>
      <!-- 图表页面-->
      <el-dialog
        class="chartDialog"
        :title="chartTitle"
        v-model="dialogChartVisible"
        v-if="dialogChartVisible"
        :close-on-click-modal="false"
        :modal-append-to-body="false"
      >
        <billAlarmChart
          ref="billAlarmChart"
          :resourceId="resourceId"
          :linkId="linkId"
          :dataTime="dateTime"
        ></billAlarmChart>
      </el-dialog>
    </div>
  </el-card>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import { getLinkAccountList, getExistsLinkBillDates } from '@/api/dataBilling'
import { ElMessage as Message } from 'element-plus'
import { parseTime } from '@/utils/index'
import billAlarmSetting from './billingAlarmSetting'
import billAlarmChart from './billingAlarmChart'

export default {
  data() {
    return {
      searchStartTime: '',
      searchEndTime: '',
      searchDataName: '',
      queryForm: {
        dataName: '',
        dataTime: '',
      },
      loading: false,
      billStatisticsData: [],
      pageDetail: {
        pageNo: 1,
        limit: 20,
        total: 0,
        sizes: [10, 20, 30, 50, 100],
      },
      formTitle: '对账异常告警配置',
      dialogFormVisible: false,
      resourceId: '',
      linkId: '',
      chartParams: null,
      dateTime: '',
      // direction: '',
      chartTitle: '数据对账图',
      dialogChartVisible: false,
      sortTableDict: {
        column: '',
        order: '',
      },
      filterAlarmType: null,
      filterIsPush: '',
      markDate: [],
      storageMap: {
        1: '消息包',
        2: '数据文件',
        3: '数据库',
        31: 'odps',
        32: 'hive',
        33: 'click',
      },
      ElIconSearch,
    }
  },
  name: 'billStatistics',
  components: {
    billAlarmSetting,
    billAlarmChart,
  },
  mounted() {
    if (this.$route.query.alarmType == '1') {
      this.filterAlarmType = 1
      this.$refs.statisticsTable.columns[16].filteredValue = ['1']
    } else {
      this.filterAlarmType = this.$route.query.alarmType
    }
    if (this.$route.query.statisticTime) {
      this.queryForm.dataTime = this.$route.query.statisticTime
    } else {
      this.initDatePicker()
    }

    this.getExistsLinkBillDatesFn()
  },
  methods: {
    getImageUrl,
    getExistsLinkBillDatesFn() {
      getExistsLinkBillDates({}).then((res) => {
        this.markDate = res.data
      })
    },
    // 时间初始化
    initDatePicker() {
      let yestoday = new Date()
      yestoday.setDate(yestoday.getDate() - 1)
      let timeToday = parseTime(yestoday, '{y}-{m}-{d}')
      this.queryForm.dataTime = timeToday
    },

    initSearch() {
      this.pageDetail.pageNo = 1
      this.onSearch()
    },

    // 点击查询按钮之后查询相关数据
    onSearch() {
      if (this.disabledQuery) {
        return
      }
      if (!this.queryForm.dataTime) {
        this.sendMessage('更新时间不能为空', 'warning')
        return
      }

      let params = {
        dataName: this.queryForm.dataName,
        isPush: this.filterIsPush,
        alarmState: this.filterAlarmType,
        dataTime: this.queryForm.dataTime + ' 00:00:00',
        sortType: this.sortTableDict.order,
        sortColumn: this.sortTableDict.column,
        resourceId: '',
        pageSize: this.pageDetail.limit,
        pageNum: this.pageDetail.pageNo,
      }

      this.loading = true
      return new Promise((resolve, reject) => {
        getLinkAccountList(params)
          .then((response) => {
            resolve(response)
            this.loading = false
            this.pageDetail.pageNo = response.data.current
            this.pageDetail.total = response.data.total
            this.billStatisticsData = response.data.records
          })
          .catch((error) => {
            this.loading = false
            this.initTable()
            reject('数据对账异常告警信息查询接口报错' + error)
          })
      })
    },

    // 改变页面大小处理
    handleSizeChange(val) {
      this.pageDetail.limit = val
      this.pageDetail.pageNo = 1

      this.onSearch()
    },
    // 翻页处理
    handleCurrentChange(val) {
      this.pageDetail.pageNo = val

      this.onSearch()
    },
    // 初始化表格
    initTable() {
      this.billStatisticsData = []
      this.pageDetail.total = 0
      this.pageDetail.pageNo = 1
      this.pageDetail.limit = 20
    },
    // 表头的字段筛选
    filterChangeTable(filters) {
      //  字段的 column-index
      let row = null
      //  选择的值  如果值为 undefined 表示查询所有
      let val = null
      for (const i in filters) {
        row = i
        val = filters[i][0]
      }
      if (val === undefined) {
        val = null
      }
      // 项目名称
      if (row === 'alarmState') {
        this.filterAlarmType = val
      } else if (row === 'isPush') {
        this.filterIsPush = val
      }

      this.initSearch()
    },
    // 提示信息
    sendMessage(messageText, type) {
      if (type === 'error') {
        return Message({
          message: messageText,
          type: 'error',
          duration: 2 * 1000,
        })
      } else if (type === 'warning') {
        return Message({
          message: messageText,
          type: 'warning',
          duration: 2 * 1000,
        })
      } else {
        return Message({
          message: messageText,
          type: 'info',
          duration: 2 * 1000,
        })
      }
    },
    // 行样式
    tableRowClass({ row, rowIndex }) {
      if (rowIndex % 2 !== 0) {
        return 'bgf8f9fc'
      } else {
        return ''
      }
    },
    // 私阀告警设置
    dataBillingAlarmSetting(rowData) {
      this.resourceId = rowData.resourceId
      this.dialogFormVisible = true
    },
    // 图表查看
    viewChart(rowData) {
      this.resourceId = rowData.resourceId
      this.dateTime = rowData.dataTime
      this.linkId = rowData.linkId
      this.dialogChartVisible = true
    },
    // 查看异常数据
    viewError(rowData) {
      this.$router.push({
        name: 'errorDataList',
        query: {
          dataName: rowData.dataName,
          tableNameEn: rowData.tableNameEn,
          resourceId: rowData.resourceId,
        },
      })
    },
    // 对账详情
    reconcileationDetail(row, accessType) {
      let billTache = 1

      let sourceId = null
      // 数据处理
      if (accessType === 'standardization') {
        sourceId = row.sourceId
        billTache = 2
      } else {
        // 数据入库
        billTache = 3
        // 数据入库
        sourceId = row.resourceId
      }

      this.$router.push({
        name: 'dataBilling',
        query: {
          billTache: billTache,
          dateUpdate: row.dataTime,
          sourceId, // 数据处理
          // dataName: row.resourceName,
        },
      })
    },
    // 关闭设置弹框
    closeSettingDialog() {
      this.dialogFormVisible = false
      this.pageDetail.pageNo = 1

      this.initSearch()
    },

    // 排序
    sortChangeTable(data) {
      // 点击的排序的字段
      let column = data.prop
      let order = data.order
      if (column.indexOf('Str') != -1) {
        this.sortTableDict.column = column.replace('Str', '')
      } else {
        this.sortTableDict.column = column
      }
      if (order === 'ascending') {
        this.sortTableDict.order = 'asc'
      } else if (order === 'descending') {
        this.sortTableDict.order = 'desc'
      } else {
        this.sortTableDict.column = ''
        this.sortTableDict.order = ''
      }
      this.pageDetail.pageNo = 1

      // 重新获取表格中的数据
      this.initSearch()
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight
    },
    pickerOptions: function () {
      let _this = this
      return {
        cellClassName: (time) => {
          if (
            _this.markDate &&
            _this.markDate.indexOf(parseTime(time, '{y}-{m}-{d}')) != -1 // + " 00:00:00"
          ) {
            return 'marked'
          }
        },
      }
    },

    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据对账'] || []
    },
    disabledAdd: function () {
      return !this.operateAuth.includes('新增')
    },
    disabledEdit: function () {
      return !this.operateAuth.includes('编辑')
    },
    disabledDel: function () {
      return !this.operateAuth.includes('删除')
    },
    disabledQuery: function () {
      return !this.operateAuth.includes('查询')
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.billing-alarm-card {
  padding: 15px;
  border: 0;
  border-radius: 0;
}

.check-bill {
  display: inline-block;
  width: 18px;
  height: 18px;
  background: url(../../../assets/image/sjdz.png) no-repeat center;
  cursor: pointer;
}

.fc-red {
  color: red;
}
.fc-green {
  color: rgb(12, 194, 42);
}
:deep(.el-table__body tr.current-row > td){
  background-color: #edf7ff !important;
}
:deep(tr.el-table__row:hover > td){
  background-color: rgb(238, 238, 238) !important;
}
:deep(tr.el-table__row.bgf8f9fc){
  background-color: #f8f9fc;
}
:deep(.el-table--border),
.el-table--group {
}
</style>

<style lang="scss">
.billing-alarm-card .el-card__body {
  padding: 0;
}
.billing-alarm-card .el-form-item--small.el-form-item {
  margin-bottom: 12px;
}
.el-table .cell {
  white-space: pre-line;
}
.billing-alarm-card {
  .search-input {
    width: 200px;
    float: left;
    margin-right: 10px;
  }
}
.chartDialog .el-dialog {
  width: 80%;
  display: flex;
  flex-direction: column;
  max-height: calc(100% - 60px);
  max-width: calc(100% - 60px);
}

.chartDialog .el-dialog__body {
  flex: 1;
  overflow-y: auto;
}

.billing-alarm-card .el-form-item--small .el-form-item__content {
  height: 30px;
}

.marked {
  background: url(@/assets/image/tableOrganizationIndex/多边形3拷贝5.png)
    no-repeat right top;
  background-size: 30%;
}
</style>
