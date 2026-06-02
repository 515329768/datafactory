<template>
  <div class="content" :style="{ height: scrollerHeight - 40 }">
    <el-card class="box-card cardClass" shadow="never">
      <div slot="header" class="clearfix">
        <!--                <div class="currentPage" >-->
        <!--                    <el-breadcrumb separator=">">-->
        <!--                        <el-breadcrumb-item :to="{ path: '/dataSynchronizationReport' }">数据同步报表</el-breadcrumb-item>-->
        <!--                    </el-breadcrumb>-->
        <!--                </div>-->
        <div style="float: right">
          <el-input
            v-model="nodeNameInput"
            placeholder="工作流节点名称"
            style="width: 160px; margin-left: 2px"
            size="small"
            clearable
          ></el-input>
          <el-input
            v-model="sourceTableNameInput"
            placeholder="源表名关键字"
            style="width: 160px; margin-left: 5px"
            size="small"
            clearable
          ></el-input>
          <el-input
            v-model="targetTableNameInput"
            placeholder="目标表名关键字"
            style="width: 160px; margin-left: 5px"
            size="small"
            clearable
          ></el-input>
          <span style="font-size: 13px; color: #606266">任务执行日期：</span>
          <el-date-picker
            class="datePicker"
            size="small"
            v-model="taskOpenDate"
            type="date"
            placeholder="开始日期"
            value-format="yyyy-MM-dd"
          >
          </el-date-picker>
          <span>~ </span>
          <el-date-picker
            class="datePicker"
            size="small"
            v-model="taskEndDate"
            type="date"
            placeholder="结束日期"
            value-format="yyyy-MM-dd"
          >
          </el-date-picker>
          <el-button
            slot="append"
            size="small"
            type="primary"
            class="search-btn"
            @click="searchTask"
          >
            搜索
          </el-button>
        </div>
        <el-button
          slot="append"
          size="small"
          type="primary"
          style="float: left"
          class="search-btn"
          @click="openExportSetting()"
        >
          导出
        </el-button>
      </div>
      <div class="cont-menu">
        <div class="cont-table">
          <el-table
            ref="multipleTable"
            tooltip-effect="light"
            size="small"
            :height="scrollerHeight - 126"
            class="table-detail"
            v-loading="loading"
            :data="tableData"
            border
            stripe
            :default-sort="{ prop: 'beginRunningTime', order: 'descending' }"
            @sort-change="sortChangeTable"
            @filter-change="tableFilterChange"
            :header-cell-style="{ height: '38px', padding: '0px 0' }"
            :cell-style="{ height: '30px', padding: '3px 0' }"
          >
            <el-table-column
              prop="rowNumber"
              align="center"
              label="序号"
              width="50"
              fixed
            >
            </el-table-column>
            <el-table-column
              prop="taskId"
              align="center"
              show-overflow-tooltip
              label="任务实例ID"
              width="80"
              v-if="false"
            >
            </el-table-column>
            <el-table-column
              prop="id"
              align="center"
              show-overflow-tooltip
              label="历史任务自增ID"
              width="80"
              v-if="false"
            >
            </el-table-column>
            <el-table-column
              prop="nodeId"
              align="center"
              show-overflow-tooltip
              label="工作流节点ID"
              width="80"
              v-if="false"
            >
            </el-table-column>
            <el-table-column
              prop="nodeName"
              align="center"
              show-overflow-tooltip
              label="工作流节点名称"
              width="110"
              fixed
            >
            </el-table-column>
            <el-table-column
              prop="nodeFlowName"
              align="center"
              show-overflow-tooltip
              label="工作流所属项目"
              width="110"
              fixed
            >
            </el-table-column>
            <el-table-column
              prop="synchronizationStatus"
              align="center"
              show-overflow-tooltip
              label="同步状态"
              width="100"
              column-key="synchronizationStatus"
              :filters="tableFilterHeader.synchronizationStatusShowList"
              :filter-method="filterStatus"
              :filter-multiple="true"
              filter-placement="bottom-end"
            >
              <template slot-scope="scope">
                <p
                  v-if="scope.row.synchronizationStatus === 6"
                  class="cell-style"
                >
                  运行成功
                </p>
                <p
                  v-else-if="scope.row.synchronizationStatus === 5"
                  style="color: #ff353a"
                  class="cell-style"
                >
                  运行失败
                </p>
                <p
                  v-else-if="scope.row.synchronizationStatus === 4"
                  class="cell-style"
                >
                  运行中
                </p>
                <p
                  v-else-if="scope.row.synchronizationStatus === 3"
                  class="cell-style"
                >
                  等待资源
                </p>
                <p
                  v-else-if="scope.row.synchronizationStatus === 2"
                  class="cell-style"
                >
                  等待时间
                </p>
                <p
                  v-else-if="scope.row.synchronizationStatus === 1"
                  class="cell-style"
                >
                  未运行
                </p>
                <p v-else class="cell-style">
                  {{ scope.row.synchronizationStatus }}
                </p>
              </template>
            </el-table-column>
            <el-table-column
              prop="sourceTableName"
              align="center"
              label="源表名"
              show-overflow-tooltip
              width="100"
              sortable
            >
            </el-table-column>
            <el-table-column
              prop="sourceType"
              align="center"
              show-overflow-tooltip
              label="源表存储位置"
              width="110"
              column-key="sourceType"
              :filters="tableFilterHeader.sourceTypeShowList"
              :filter-method="filterStatus"
              :filter-multiple="true"
              filter-placement="bottom-end"
            >
            </el-table-column>
            <el-table-column
              prop="sourceTableProject"
              align="center"
              show-overflow-tooltip
              label="源表所在库"
              width="100"
              column-key="sourceTableProject"
              :filters="tableFilterHeader.sourceTableProjectShowList"
              :filter-method="filterStatus"
              :filter-multiple="true"
              filter-placement="bottom-end"
            >
            </el-table-column>
            <el-table-column
              prop="targetTableName"
              align="center"
              show-overflow-tooltip
              label="目标表名"
              width="120"
              sortable
            >
            </el-table-column>
            <el-table-column
              prop="targetType"
              align="center"
              label="目标表存储位置"
              width="120"
              column-key="targetType"
              :filters="tableFilterHeader.targetTypeShowList"
              :filter-method="filterStatus"
              :filter-multiple="true"
              filter-placement="bottom-end"
            >
            </el-table-column>
            <el-table-column
              prop="targetTableProject"
              align="center"
              show-overflow-tooltip
              label="目标表所在库"
              width="120"
              column-key="targetTableProject"
              :filters="tableFilterHeader.targetTableProjectShowList"
              :filter-method="filterStatus"
              :filter-multiple="true"
              filter-placement="bottom-end"
            >
            </el-table-column>
            <el-table-column
              prop="cronExpress"
              align="center"
              show-overflow-tooltip
              label="同步周期"
              width="120"
            >
            </el-table-column>
            <el-table-column
              prop="createTime"
              align="center"
              show-overflow-tooltip
              label="任务创建时刻"
              width="140"
              sortable
            >
            </el-table-column>
            <el-table-column
              prop="beginRunningTime"
              align="center"
              show-overflow-tooltip
              label="任务启动时刻"
              width="140"
              sortable
            >
            </el-table-column>
            <el-table-column
              prop="finishTime"
              align="center"
              show-overflow-tooltip
              label="任务结束时刻"
              width="140"
              sortable
            >
            </el-table-column>
            <el-table-column
              prop="taskTotalTime"
              align="center"
              show-overflow-tooltip
              label="任务运行耗时"
              width="140"
            >
            </el-table-column>
            <el-table-column
              prop="taskAverageTraffic"
              align="center"
              show-overflow-tooltip
              label="任务平均流量"
              width="100"
            >
            </el-table-column>
            <el-table-column
              prop="recordWritingSpeed"
              align="center"
              show-overflow-tooltip
              label="任务写入速度"
              width="100"
            >
            </el-table-column>
            <el-table-column
              prop="readRecords"
              align="center"
              show-overflow-tooltip
              label="读出记录总数"
              width="120"
              sortable
            >
            </el-table-column>
            <el-table-column
              prop="readFailureRecords"
              align="center"
              show-overflow-tooltip
              label="读写失败总数"
              width="120"
              sortable
            >
            </el-table-column>
            <el-table-column
              prop="writeRecords"
              align="center"
              show-overflow-tooltip
              label="写入成功总数"
              width="120"
              sortable
            >
            </el-table-column>

            <el-table-column align="center" label="日志详细" width="80">
              <template slot-scope="scope">
                <el-icon class="lookLogImg"><el-icon-view /></el-icon>
              </template>
            </el-table-column>
            <el-table-column align="center" label="同步历史日志" width="100">
              <template slot-scope="scope">
                <i
                  @click="lookHistoryLog(scope.row)"
                  title="同步历史日志"
                  class="lookHistoryLogImg"
                ></i>
              </template>
            </el-table-column>
          </el-table>
          <div style="text-align: right; padding: 10px 0">
            <el-pagination
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              :current-page="tablePaginationParameter.currentPage"
              :page-sizes="[10, 20, 30, 50, 100]"
              :page-size="tablePaginationParameter.pageSize"
              layout="total, sizes, prev, pager, next, jumper"
              :total="tablePaginationParameter.totalCount"
            >
            </el-pagination>
          </div>
        </div>
      </div>
      <!-- 日志的详细信息-->
      <div class="my-dialog">
        <el-dialog
          title="同步日志详情"
          :visible.sync="dialogFormVisible"
          width="70%"
        >
          <div
            :style="{
              maxHeight: dialogScrollerHeight,
              overflowY: 'auto',
            }"
          >
            <pre
              v-html="logMessage"
              style="
                word-break: break-all;
                margin-top: -15px;
                white-space: pre-wrap;
                font-family: 'consolas' !important;
                line-height: 20px;
              "
            ></pre>
          </div>
        </el-dialog>
      </div>
      <!--历史任务查询设置-->
      <div class="my-dialog">
        <el-dialog
          title="历史日志查询设置"
          :visible.sync="historyLogVisible"
          width="20%"
        >
          <div style="margin-left: 50px">
            <label>节点名称：</label>
            <span style="margin-left: 5px; color: #0eb0f4">{{
              queryHistory.historyNodeName
            }}</span>
          </div>
          <div style="margin-top: 15px; margin-bottom: 15px; margin-left: 50px">
            <label>任务执行日期：</label>
            <el-date-picker
              class="datePicker"
              size="small"
              popper-class="data-synch-report-pop"
              v-model="queryHistory.taskOpenDateHistory"
              type="date"
              placeholder="开始日期"
              value-format="yyyy-MM-dd"
              style="width: 140px; margin-left: 5px; margin-right: 5px"
            >
            </el-date-picker>
            <span>~ </span>
            <el-date-picker
              class="datePicker"
              size="small"
              popper-class="data-synch-report-pop"
              v-model="queryHistory.taskEndDateHistory"
              type="date"
              placeholder="结束日期"
              value-format="yyyy-MM-dd"
              style="width: 140px; margin-left: 5px"
            >
            </el-date-picker>
          </div>
          <div style="margin: 0 auto; width: 80px">
            <el-button
              slot="append"
              size="small"
              type="primary"
              @click="queryHistoryLog"
            >
              查询
            </el-button>
          </div>
        </el-dialog>
      </div>
    </el-card>
    <div class="my-dialog">
      <el-dialog
        :title="form.title"
        :visible.sync="exportDialogFormVisible"
        :close-on-click-modal="false"
        style="width: 700px; margin: 0px auto"
      >
        <el-form :model="form" ref="exportSettingForm" size="small">
          <el-form-item label="文件格式:" prop="fileType">
            <el-radio-group v-model="form.fileType">
              <el-row
                ><el-radio :label="1">xls</el-radio
                ><el-radio :label="2">csv</el-radio
                ><el-radio :label="3">doc</el-radio></el-row
              >
            </el-radio-group>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button size="small" type="primary" @click="exportList"
            >导 出</el-button
          >
          <el-button size="small" type="primary" @click="cancelDialog"
            >取 消</el-button
          >
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { View as ElIconView } from '@element-plus/icons'
import { parseTime } from '@/utils/index'
import {
  queryDataSynchronizationTable,
  queryDataSynchronizationLog,
  exportDataTable,
} from '@/api/dataSynchronizationReport'
export default {
  components: {
    ElIconView,
  },
  name: 'data-synchronization-report',
  data() {
    return {
      queryHistory: {
        taskOpenDateHistory: '',
        taskEndDateHistory: '',
        historyNodeName: '',
        rowData: null,
      },
      logMessage: null,
      historyLogVisible: false,
      dialogFormVisible: false,
      exportDialogFormVisible: false,
      form: {
        fileType: 1,
        title: '',
      },
      // 存储查询到的数据
      tableData: [],
      // 查询条件的相关信息
      sourceTableNameInput: '',
      targetTableNameInput: '',
      nodeNameInput: '',
      taskOpenDate: '',
      taskEndDate: '',
      loading: false,
      // 表格中的相关参数
      tableParameter: {
        column: 'beginRunningTime',
        order: 'desc',
      },
      tablePaginationParameter: {
        currentPage: 1,
        pageSize: 20,
        totalCount: 0,
      },
      // 表头筛选的的相关参数
      tableFilterHeader: {
        // 表头中查询到的样例列表
        sourceTypeShowList: [
          { text: 'ODPS', value: 'ODPS' },
          { text: 'ADS', value: 'ADS' },
        ],
        sourceTableProjectShowList: [
          { text: 'kunlun', value: 'kunlun' },
          { text: 'synods', value: 'synods' },
        ],
        targetTypeShowList: [
          { text: 'ODPS', value: 'ODPS' },
          { text: 'ADS', value: 'ADS' },
        ],
        targetTableProjectShowList: [
          { text: 'kunlun', value: 'kunlun' },
          { text: 'synods', value: 'synods' },
        ],
        synchronizationStatusShowList: [
          { text: '运行成功', value: '6' },
          { text: '运行失败', value: '5' },
          { text: '运行中', value: '4' },
          { text: '等待资源', value: '3' },
          { text: '等待时间', value: '2' },
          { text: '未运行', value: '1' },
        ],
        // 点击筛选之后的存储的数据
        sourceTypeFilterList: null,
        sourceTableProjectFilterList: null,
        targetTypeFilterList: null,
        targetTableProjectFilterList: null,
        synchronizationStatusFilterList: null,
      },
    }
  },
  mounted() {
    this.initDatePicker()
  },
  methods: {
    exportList() {
      if (this.taskOpenDate === '' || this.taskOpenDate === null) {
        this.$message.error('任务开始时间为空，不能导出')
        return
      }
      if (this.taskEndDate === '' || this.taskEndDate === null) {
        this.$message.error('任务结束时间为空，不能导出')
        return
      }
      let params = {
        nodeNameInput: this.nodeNameInput,
        sourceTableNameInput: this.sourceTableNameInput,
        targetTableNameInput: this.targetTableNameInput,
        taskOpenDate: this.taskOpenDate,
        taskEndDate: this.taskEndDate,
        sourceTypeFilterList: this.tableFilterHeader.sourceTypeFilterList,
        sourceTableProjectFilterList:
          this.tableFilterHeader.sourceTableProjectFilterList,
        targetTypeFilterList: this.tableFilterHeader.targetTypeFilterList,
        targetTableProjectFilterList:
          this.tableFilterHeader.targetTableProjectFilterList,
        synchronizationStatusFilterList:
          this.tableFilterHeader.synchronizationStatusFilterList,
        type: this.form.fileType,
      }
      this.$message.info('开始导出数据同步报表信息')
      return new Promise((resolve, reject) => {
        exportDataTable(params)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/json;charset=utf-8',
            })
            console.log(blob)
            let fileName
            if (this.form.fileType === 1) {
              fileName = '数据同步报表统计信息.xls'
            }
            if (this.form.fileType === 2) {
              fileName = '数据同步报表统计信息.csv'
            }
            if (this.form.fileType === 3) {
              fileName = '数据同步报表统计信息.doc'
            }
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
            this.cancelDialog()
          })
          .catch((error) => {
            reject(error)
            this.$message.error('导出数据报错')
          })
      })
    },
    cancelDialog() {
      this.exportDialogFormVisible = false
    },
    openExportSetting() {
      let _this = this
      _this.exportDialogFormVisible = true
      _this.form.title = '数据同步报表导出设置'
      _this.form.fileType = 1
    },
    queryHistoryLog() {
      if (
        this.queryHistory.taskOpenDateHistory === '' ||
        this.queryHistory.taskEndDateHistory === ''
      ) {
        this.$message.error('开始时间/结束时间不能为空')
        return
      }
      if (
        this.queryHistory.rowData.nodeId === '' ||
        this.queryHistory.rowData.nodeId === null
      ) {
        this.$message.error('该行数据的nodeId为空，不能查询历史日志信息')
        return
      }
      let hostVisit = window.apiHostSetting.VUE_APP_DATAGOVERNACEMAINWEB
      let params = {
        taskOpenDateHistory: this.queryHistory.taskOpenDateHistory,
        taskEndDateHistory: this.queryHistory.taskEndDateHistory,
        nodeId: this.queryHistory.rowData.nodeId,
        nodeName: this.queryHistory.historyNodeName,
      }
      sessionStorage.setItem('queryHistoryLog', JSON.stringify(params))
      const routeData = this.$router.resolve({
        name: 'historyLogQueryShow',
      })
      window.open(
        hostVisit +
          '?src=' +
          encodeURIComponent(
            window.protocol + window.location.host + routeData.href
          ) +
          '&title=历史日志查询结果'
      )
      this.historyLogVisible = false
      this.queryHistory.rowData = null
    },
    lookHistoryLog(row) {
      this.queryHistory.historyNodeName = row.nodeName
      this.queryHistory.taskEndDateHistory = ''
      this.queryHistory.taskOpenDateHistory = ''
      this.queryHistory.rowData = row
      this.historyLogVisible = true
    },

    // 搜索按钮的点击事件，查询数据
    searchTask() {
      let queryParams = {
        nodeNameInput: this.nodeNameInput,
        sourceTableNameInput: this.sourceTableNameInput,
        targetTableNameInput: this.targetTableNameInput,
        taskOpenDate: this.taskOpenDate,
        taskEndDate: this.taskEndDate,
        sourceTypeFilterList: this.tableFilterHeader.sourceTypeFilterList,
        sourceTableProjectFilterList:
          this.tableFilterHeader.sourceTableProjectFilterList,
        targetTypeFilterList: this.tableFilterHeader.targetTypeFilterList,
        targetTableProjectFilterList:
          this.tableFilterHeader.targetTableProjectFilterList,
        synchronizationStatusFilterList:
          this.tableFilterHeader.synchronizationStatusFilterList,
        pageNum: this.tablePaginationParameter.currentPage,
        pageSize: this.tablePaginationParameter.pageSize,
        sortName: this.tableParameter.column,
        sortBy: this.tableParameter.order,
      }
      this.loading = true
      queryDataSynchronizationTable(queryParams)
        .then((response) => {
          let pageValue = response.data.pageInfoMap
          if (pageValue === null) {
            this.tableData = []
            this.tablePaginationParameter.totalCount = 0
          } else {
            this.tableData = pageValue.rows
            this.tableData.forEach((item, index) => {
              item.rowNumber =
                (this.tablePaginationParameter.currentPage - 1) *
                  this.tablePaginationParameter.pageSize +
                1 +
                index
            })
            this.tableData.sort(function (a, b) {
              let va1 = a.rowNumber
              let va2 = b.rowNumber
              return va2 - va1
            })
            this.tablePaginationParameter.totalCount = pageValue.total
          }
          this.tableFilterHeader.sourceTypeShowList =
            response.data.sourceTypeShowList
          this.tableFilterHeader.sourceTableProjectShowList =
            response.data.sourceTableProjectShowList
          this.tableFilterHeader.targetTypeShowList =
            response.data.targetTypeShowList
          this.tableFilterHeader.targetTableProjectShowList =
            response.data.targetTableProjectShowList

          this.loading = false
        })
        .catch((error) => {
          this.initTableData()
          this.loading = false
        })
    },
    // 监听表格的排序方法
    sortChangeTable(data) {
      let column = data.prop
      // ascending descending null
      let order = data.order
      this.tableParameter.column = column
      if (order === 'ascending') {
        this.tableParameter.order = 'asc'
      } else if (order === 'descending') {
        this.tableParameter.order = 'desc'
      } else {
        this.tableParameter.column = ''
        this.tableParameter.order = ''
      }
      // 重新获取表格中的数据
      this.searchTask()
    },

    //-----------------分页插件会用到的方法 --------------------------
    // 每页大小改变之后的效果
    handleSizeChange(val) {
      this.tablePaginationParameter.pageSize = val
      this.searchTask()
    },
    // 第几页发生改变之后的效果
    handleCurrentChange(val) {
      this.tablePaginationParameter.currentPage = val
      this.searchTask()
    },
    //-----------------分页插件会用到的方法 --------------------------
    // 同步状态的格式化
    synchronizationStatusFormatter(row, column) {
      if (row[column.property] === 6) {
        return '运行成功'
      } else if (row[column.property] === 5) {
        return '运行失败'
      } else if (row[column.property] === 4) {
        return '运行中'
      } else if (row[column.property] === 3) {
        return '等待资源'
      } else if (row[column.property] === 2) {
        return '等待时间'
      } else if (row[column.property] === 1) {
        return '未运行'
      } else {
        return row[column.property]
      }
    },
    // ---------------------筛选格式的方法------------------
    filterStatus(value, row) {
      return true
    },
    // 表格的选择框条件改变后的触发事件
    tableFilterChange(filters) {
      //  字段的 column-index
      let rowName = null
      //  选择的值  如果值为 undefined 表示查询所有
      let val = null
      for (const i in filters) {
        rowName = i
        val = filters[i]
      }
      if (val != null && val != undefined) {
        if (val.length === 0) {
          val = null
        }
      }

      // 点击筛选之后的触发事件，重新存储筛选到的数据
      if (rowName === 'sourceType') {
        this.tableFilterHeader.sourceTypeFilterList = val
      } else if (rowName === 'sourceTableProject') {
        this.tableFilterHeader.sourceTableProjectFilterList = val
      } else if (rowName === 'targetType') {
        this.tableFilterHeader.targetTypeFilterList = val
      } else if (rowName === 'targetTableProject') {
        this.tableFilterHeader.targetTableProjectFilterList = val
      } else if (rowName === 'synchronizationStatus') {
        this.tableFilterHeader.synchronizationStatusFilterList = val
      } else {
        this.$message.error('表头字段：' + rowName + '没有做出筛选事件')
      }
      // 重新查询表的信息
      this.searchTask()
    },
    lookLogModal(rowData) {
      // 获取日志信息的详情
      let queryParams = {
        taskId: rowData.taskId,
        id: rowData.id,
      }
      this.loading = true
      this.logMessage = ''
      queryDataSynchronizationLog(queryParams)
        .then((response) => {
          this.logMessage = response.data || ''
          this.dialogFormVisible = true
          this.loading = false
        })
        .catch(() => {
          this.loading = false
        })
    },
    // ---------------------
    // 初始化时间
    initDatePicker() {
      let timeToday = parseTime(new Date(), '{y}-{m}-{d}')
      this.taskOpenDate = timeToday
      this.taskEndDate = timeToday
    },
    initTableData() {
      this.tableData = []
      this.tablePaginationParameter.currentPage = 1
      this.tablePaginationParameter.pageSize = 10
      this.tablePaginationParameter.totalCount = 0
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight
    },
    dialogScrollerHeight: function () {
      return window.innerHeight - 250 + 'px'
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.cardClass {
  border: 0;
  border-radius: 0;
  padding: 15px;
}
.content {
  background-color: #fff;
  box-shadow: 0px 0px 0px 0px rgba(0, 0, 0, 0.5);
  width: 100%;
  position: relative;
  .currentPage {
    font-size: 15px;
    color: #333;
    border-left: 4px solid #63dbfa;
  }
  .cont-menu {
  }
  .cont-table {
    max-height: calc(100% - 112px);
    margin-top: 10px;
  }
}
span {
  margin-left: 5px;
  font-size: 15px;
}
.datePicker {
  width: 140px;
  margin-left: 5px;
}
.lookLogImg {
  display: inline-block;
  width: 100%;
  height: 100%;
  color: $mainColor;
  font-size: 16px;
  cursor: pointer;
}
.lookHistoryLogImg {
  display: inline-block;
  width: 15px;
  height: 15px;
  background: url(../../../assets/image/searchHistoryLog.png) no-repeat center;
  cursor: pointer;
  background-size: 100%;
  vertical-align: middle;
}
.pageAddressOne {
  padding-left: 5px;
}
.pageAddressTwo:hover {
  @include transitionBorder;
  border-radius: 2px;
}
.search-btn {
  height: 30px;
  margin-left: 5px;
  width: 70px;
  border-color: $mainColor;
  color: $mainColor;
  white-space: nowrap;
  background-color: white;
  font-size: 13px;
  &:hover {
    @include transitionBg;
  }
}
.cell-style {
  box-sizing: border-box;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: normal;
  word-break: break-all;
  line-height: 23px;
  padding-left: 10px;
  padding-right: 10px;
  margin: 0;
}
</style>

<style lang="scss">
.el-card__header {
  padding: 0;
  border: 0;
}
.el-card__body {
  padding: 0;
}
.data-synch-report-pop {
  z-index: 9999999 !important;
}
</style>
