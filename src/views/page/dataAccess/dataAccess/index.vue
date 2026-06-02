<template>
  <div class="data-access">
    <div class="data-access-content">
      <div class="search-bar mb-m">
        <div>
          <el-date-picker
            v-model="scheduleTime"
            type="daterange"
            size="small"
            range-separator="-"
            start-placeholder="调度开始日期"
            end-placeholder="调度结束日期"
            value-format="yyyy-MM-dd"
            style="width: 240px"
          ></el-date-picker>
          <el-select
            v-model="queryFieldType"
            size="small"
            placeholder="请选择"
            style="width: 200px; margin: 0 10px"
            @keyup.enter.native="searchHandle"
          >
            <el-option
              v-for="item in searchOptions"
              :key="item.value"
              :label="item.text"
              :value="item.value"
            ></el-option>
          </el-select>
          <el-input
            v-model="queryInfo"
            placeholder="请输入检索关键字"
            clearable
            size="small"
            style="width: 200px; margin-right: 10px"
            @keyup.enter.native="searchHandle"
          ></el-input>
          <el-button
            plain
            :icon="ElIconSearch"
            size="small"
            :disabled="disabledQuery"
            @click="searchHandle"
            >搜索</el-button
          >
        </div>
        <div>
          <el-button
            plain
            size="small"
            @click="handleAdd"
            :disabled="disabledAdd"
            >新增</el-button
          >

          <el-button
            plain
            size="small"
            @click="handleStart"
            :disabled="disabledEdit || disabledAdd"
            >启动</el-button
          >
          <el-button
            plain
            size="small"
            @click="handleStop"
            :disabled="disabledEdit || disabledAdd"
            >停止</el-button
          >

          <el-badge :model-value="waitSize" style="margin: 0 20px 2px 10px">
            <el-button
              plain
              size="small"
              @click="goQueue"
              :disabled="disabledEdit"
              >排队管理</el-button
            >
          </el-badge>
          <el-dropdown trigger="click" @command="handleCommand">
            <el-button type="primary" size="small">
              更多
              <el-icon class="el-icon--right"><el-icon-arrow-down /></el-icon>
            </el-button>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item command="delete">
                <el-button size="medium" type="text" :disabled="disabledDel"
                  >删 除</el-button
                >
              </el-dropdown-item>
              <el-dropdown-item command="export">
                <el-button size="medium" type="text" :disabled="disabledQuery"
                  >导 出</el-button
                >
              </el-dropdown-item>

              <el-dropdown-item command="pointToSpan">
                <el-button
                  size="medium"
                  type="text"
                  :disabled="disabledAdd && disabledEdit"
                  >立即执行</el-button
                >
              </el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </div>
      </div>
      <el-table
        class="my-table"
        ref="multipleTable"
        border
        :data="accessTableData"
        tooltip-effect="light"
        v-loading="loading"
        @filter-change="filterChange"
        @sort-change="sortChange"
        @selection-change="handleSelectionChange"
        height="calc(100% - 84px)"
        style="width: 100%"
        @header-dragend="headerDragend"
      >
        <el-table-column fixed type="selection" width="50"></el-table-column>
        <el-table-column
          fixed
          type="index"
          align="center"
          label="序号"
          width="60"
        ></el-table-column>
        <el-table-column
          fixed
          prop="jobName"
          show-overflow-tooltip
          label="任务名称"
          min-width="200px"
        ></el-table-column>
        <el-table-column
          prop="dataName"
          show-overflow-tooltip
          label="数据名称"
          min-width="160px"
        ></el-table-column>
        <el-table-column
          prop="sourceDataStandardCode"
          show-overflow-tooltip
          label="源数据协议"
          min-width="180px"
        ></el-table-column>
        <el-table-column
          prop="mainClass"
          column-key="mainClass"
          :filters="mainClassFilterList"
          :filter-method="filterMethod"
          show-overflow-tooltip
          label="任务大类"
          min-width="150px"
          sortable
        ></el-table-column>
        <el-table-column
          prop="subClass"
          column-key="subClass"
          :filters="tasksubclassFilterList"
          :filter-method="filterMethod"
          show-overflow-tooltip
          label="任务小类"
          min-width="160px"
          sortable
        ></el-table-column>
        <el-table-column
          prop="scheduleState"
          column-key="scheduleState"
          :filters="scheduleStateFilterList"
          :filter-method="filterMethod"
          show-overflow-tooltip
          label="调度状态"
          min-width="120px"
        ></el-table-column>

        <el-table-column
          prop="taskState"
          column-key="taskState"
          :filters="taskStateFilterList"
          :filter-method="filterMethod"
          show-overflow-tooltip
          label="最新执行结果"
          width="130px"
        >
          <template slot-scope="scope">
            <div class="fieldRow">
              <div
                :class="
                  scope.row.taskState &&
                  scope.row.taskState.indexOf('排队') != -1
                    ? ''
                    : 'fieldSpan'
                "
              >
                <span :class="scope.row.taskStateClass">{{
                  scope.row.taskState
                }}</span>
                <span
                  v-if="
                    scope.row.taskState &&
                    scope.row.taskState.indexOf('排队') != -1
                  "
                >
                  ({{ scope.row.waitOrder }})
                </span>
              </div>
              <el-icon><el-icon-view /></el-icon>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="lastExecuteTime"
          show-overflow-tooltip
          label="最新调度时间"
          width="160px"
        ></el-table-column>
        <el-table-column
          prop="nextExecuteTime"
          show-overflow-tooltip
          label="下次调度时间"
          width="160px"
        ></el-table-column>

        <el-table-column
          prop="createTime"
          column-key="mainClass"
          show-overflow-tooltip
          label="创建时间"
          min-width="150px"
          sortable
        ></el-table-column>
        <el-table-column
          prop="editTime"
          column-key="mainClass"
          show-overflow-tooltip
          label="修改时间"
          min-width="150px"
          sortable
        ></el-table-column>

        <el-table-column
          prop="readDataSource"
          show-overflow-tooltip
          label="读取数据源"
          min-width="150px"
        ></el-table-column>
        <el-table-column
          prop="writeDataSource"
          show-overflow-tooltip
          label="目标数据源"
          min-width="200px"
        >
          <template slot-scope="scope">
            <template
              v-if="
                scope.row.writeDataSource &&
                scope.row.writeDataSource.length > 1
              "
            >
              <span class="fieldSpan">{{
                scope.row.writeDataSource
                  .map((item) => item.dataSourceName)
                  .join(',') || ''
              }}</span>
              <el-link
                v-show="
                  scope.row.writeDataSource &&
                  scope.row.writeDataSource.length > 1
                "
                type="primary"
                :underline="false"
                @click="handleMore(scope.row)"
                >更多>></el-link
              >
            </template>
            <span v-else>{{
              (scope.row.writeDataSource &&
                scope.row.writeDataSource[0].dataSourceName) ||
              ''
            }}</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="scheduleExplain"
          show-overflow-tooltip
          label="调度信息"
          width="320px"
          sortable
        ></el-table-column>
        <!--
                  <el-table-column prop="createTime" show-overflow-tooltip label="任务创建时间" width="160px"></el-table-column>
          <el-table-column prop="editTime" show-overflow-tooltip label="任务修改时间" width="160px"></el-table-column>

          -->

        <el-table-column label="操作" width="140" align="center" fixed="right">
          <template slot-scope="scope">
            <i
              :class="[
                'el-icon-edit-outline my-icon',
                { 'cursor-not-allow': disabledEdit },
              ]"
              title="编辑"
              @click="handleEdit(scope.row)"
            ></i>

            <el-link
              :icon="ElIconRefreshLeft"
              :class="['my-icon', { 'cursor-not-allow': disabledEdit }]"
              :underline="false"
              :title="!scope.row.isIncrement ? '全量读取模式不可重置' : '重置'"
              :disabled="!scope.row.isIncrement || disabledEdit"
              @click="handleReset(scope.row)"
            ></el-link>

            <i
              :class="[
                'el-icon-time my-icon',
                { 'cursor-not-allow': disabledQuery },
              ]"
              title="历史实例"
              @click="goHistory(scope.row)"
            ></i>
            <i
              :class="[
                'el-icon-document-copy my-icon',
                { 'cursor-not-allow': disabledAdd },
              ]"
              title="复制"
              @click="handleCopy(scope.row, scope.$index)"
            ></i>
          </template>
        </el-table-column>
        <template slot="empty">
          <el-empty
            :image-size="300"
            :image="require(`@/assets/image/nodata.png`)"
          ></el-empty>
        </template>
      </el-table>
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        style="text-align: right; margin-top: 10px"
        :current-page="page.currentpage"
        :page-size="page.pagesize"
        :page-sizes="page.sizes"
        :total="page.total"
        layout="total, sizes, prev, pager, next, jumper"
      ></el-pagination>

      <!-- 目标数据源---更多 -->
      <el-dialog
        title="目标数据源"
        :visible.sync="targetVisible"
        width="600px"
        :close-on-click-modal="false"
      >
        <el-table
          class="my-table"
          ref="multipleWriteTable"
          border
          :data="targetList"
          tooltip-effect="light"
          max-height="400px"
          style="width: 100%"
        >
          <el-table-column
            type="index"
            align="center"
            label="序号"
            width="50"
          ></el-table-column>
          <el-table-column
            prop="writeId"
            show-overflow-tooltip
            label="目标名称"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="dataSourceType"
            show-overflow-tooltip
            label="目标数据源类型"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="dataSourceName"
            show-overflow-tooltip
            label="目标数据源名称"
            min-width="120px"
          ></el-table-column>
        </el-table>
      </el-dialog>

      <!-- 重置弹框 -->
      <el-dialog
        title="增量值重置"
        :visible.sync="resetVisible"
        width="740px"
        :close-on-click-modal="false"
        class="zlz-dialog"
      >
        <div v-loading="resetLoading">
          <div class="dot-title">当前值</div>
          <div class="input-line">
            <el-input
              type="textarea"
              :autosize="{ minRows: 4, maxRows: 4 }"
              v-model="rowData.currentInc"
              placeholder
              disabled
            ></el-input>
          </div>
          <div class="dot-title">重置取值</div>

          <div class="dot-sec">
            <div class="radio-line">
              <el-radio-group v-model="resetRadio" @change="resetRadioChange">
                <el-radio label="1">
                  <span>使用任务初始化增量值</span>
                </el-radio>
                <el-radio label="2">
                  <span>使用自定义增量值</span>
                </el-radio>
                <el-radio label="3">
                  <span>使用已执行实例的增量值</span>
                </el-radio>
              </el-radio-group>
            </div>

            <div class="dot-sec-right">
              <el-input
                type="textarea"
                :autosize="{ minRows: 4 }"
                v-model="rowData.setInc"
                placeholder
                :disabled="resetRadio != 2"
              ></el-input>
            </div>
          </div>
          <div class="radio-line">
            <el-date-picker
              v-model="resetTime"
              type="daterange"
              size="small"
              placeholder="请选择调度时间范围"
              value-format="yyyy-MM-dd HH:mm:ss"
              style="width: 240px; margin: 0 10px 10px 0"
            ></el-date-picker>
            <el-button
              plain
              :icon="ElIconSearch"
              size="small"
              @click="searchTable"
              >搜索</el-button
            >
            <el-table
              class="my-table"
              ref="singleTable"
              border
              :data="tableData"
              height="calc(100vh - 540px)"
              highlight-current-row
              @current-change="handleCurrentRow"
              tooltip-effect="light"
              style="width: 100%"
            >
              <el-table-column
                prop="batchId"
                show-overflow-tooltip
                label="实例ID"
                min-width="120px"
              ></el-table-column>
              <el-table-column
                prop="startTime"
                show-overflow-tooltip
                label="开始执行时间"
                min-width="160px"
              ></el-table-column>
              <el-table-column
                prop="incSymbol"
                show-overflow-tooltip
                label="增量"
                min-width="120px"
              ></el-table-column>
              <el-table-column
                prop="status"
                show-overflow-tooltip
                label="执行结果"
                min-width="100px"
              ></el-table-column>
            </el-table>
          </div>

          <el-pagination
            @size-change="handleDataSizeChange"
            @current-change="handleDataCurrentChange"
            style="text-align: right; margin: 10px 0"
            :current-page="currentDataPage"
            :page-size="pageDataSize"
            :page-sizes="pageSizes"
            :total="totalDataCount"
            layout="total, sizes,prev, pager, next, jumper"
          ></el-pagination>
        </div>

        <span slot="footer" class="dialog-footer">
          <el-button @click="closeDialog">取 消</el-button>
          <el-button type="primary" @click="resetConfirm">确 定</el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import {
  ArrowDown as ElIconArrowDown,
  View as ElIconView,
  Search as ElIconSearch,
  RefreshLeft as ElIconRefreshLeft,
} from '@element-plus/icons'
import {
  queryExecuteInfoPage,
  getAllOption,
  queryWaitSize,
  taskHandleStart,
  taskHandleStop,
  taskHandleDelete,
  taskHandleCopy,
  taskHandleDownExecuteInfo,
  taskHandleResetInc,
  taskHandleGetIncInfo,
  queryBatchIncrementRecordPage,
  pointToSpan,
} from '@/api/dataAccess/dataAccess'
import isEqual from 'lodash/isEqual'

export default {
  data() {
    return {
      loading: false,
      resetLoading: false,
      waitSize: '',
      scheduleTime: [],
      pageSizes: [10, 20, 30, 50, 100],
      searchOptions: [
        {
          text: '全部选项',
          value: 'all',
        },
      ],
      queryFieldType: 'all',
      queryInfo: '',
      accessTableData: [],
      multipleSelection: [],
      scheduleState: '',
      taskState: '',
      asc: '',
      desc: '',
      mainClassFilter: [],
      mainClassFilterList: [],
      tasksubclassFilter: [],
      tasksubclassFilterList: [],
      scheduleStateFilter: [],
      scheduleStateFilterList: [],
      taskStateFilter: [],
      taskStateFilterList: [],
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      resetVisible: false,
      rowData: {
        id: '',
        currentInc: '', // 当前增量值
        initInc: '', // 初始化配置值
        incrementFieldType: '', // 增量字段类型
        incrementValueExpression: '',
        setInc: '', // 自定义增量值
        incrementLowerLimit: '', // 使用已执行实例的增量值
      },
      resetTime: [],
      resetRadio: '3',
      input: '',
      tableData: [],
      allDataList: [],
      currentDataPage: 1,
      pageDataSize: 20,
      totalDataCount: 0,
      targetVisible: false,
      targetList: [],
      // 首次打开页面
      loadFlag: false,
      // 页面中携带的参数信息
      queryValue: {},
      ElIconSearch,
      ElIconRefreshLeft,
    }
  },
  components: {
    ElIconArrowDown,
    ElIconView,
  },
  name: 'taskManage',
  created() {
    this.getAllOption()
    this.queryWaitSize()
    this.getTableData()
    this.queryValue = Object.assign({}, this.$route.query)
  },
  computed: {
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据接入'] || []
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
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.page.currentpage = 1
      this.page.pagesize = 20
      this.getTableData()
      this.getAllOption()
      this.queryWaitSize()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    headerDragend() {
      if (this.$refs.multipleTable && this.$refs.multipleTable.doLayout) {
        this.$nextTick(() => {
          this.$refs.multipleTable.doLayout()
        })
      }
    },
    //重置增量
    resetRadioChange() {
      this.rowData.setInc = ''
    },
    searchHandle() {
      this.page.currentpage = 1
      this.$refs.multipleTable.clearSelection()
      this.getTableData()
    },
    getTableData() {
      this.loading = true
      let params = {
        scheduleStartTime:
          this.scheduleTime && this.scheduleTime.length > 0
            ? this.scheduleTime[0] + ' 00:00:00'
            : '',
        scheduleEndTime:
          this.scheduleTime && this.scheduleTime.length > 0
            ? this.scheduleTime[1] + ' 23:59:59'
            : '',
        queryFieldType: this.queryFieldType,
        queryInfo: this.queryInfo,
        mainClass: this.mainClassFilter.join(','),
        subClass: this.tasksubclassFilter.join(','),
        scheduleState: this.scheduleStateFilter.join(','),
        taskState: this.taskStateFilter.join(','),
        asc: this.asc,
        desc: this.desc,
        pageNum: this.page.currentpage,
        pageSize: this.page.pagesize,
      }
      return new Promise((resolve, reject) => {
        queryExecuteInfoPage(params)
          .then((response) => {
            this.loading = false
            // 成功绿色圆点；失败红色圆点；执行中、分片中、初始化蓝色圆点，排队、取消中、已取消黄色圆点

            const arr = response.data.list || []

            const brr = arr.map((item) => {
              const isGreen =
                item.taskState && item.taskState.indexOf('成功') != -1

              const isFail =
                item.taskState && item.taskState.indexOf('失败') != -1
              const isBlue = item.taskState
                ? item.taskState.indexOf('执行中') != -1 ||
                  item.taskState.indexOf('分片中') != -1 ||
                  item.taskState.indexOf('初始化') != -1
                : false
              const isYellow = item.taskState
                ? item.taskState.indexOf('排队') != -1 ||
                  item.taskState.indexOf('取消中') != -1 ||
                  item.taskState.indexOf('已取消') != -1
                : false

              return {
                ...item,
                taskStateClass: {
                  'text-green': isGreen,
                  'text-red': isFail,
                  'text-blue': isBlue,
                  'text-yellow': isYellow,
                },
              }
            })

            this.accessTableData = brr
            this.page.total = response.data.total
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    getAllOption() {
      return new Promise((resolve, reject) => {
        getAllOption()
          .then((response) => {
            this.searchOptions = response.data.taskqueryfield || []
            this.mainClassFilterList = response.data.taskmainclass || []
            this.tasksubclassFilterList = response.data.tasksubclass || []
            this.scheduleStateFilterList = response.data.scheduleState || []
            this.taskStateFilterList = response.data.taskState || []

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    queryWaitSize() {
      return new Promise((resolve, reject) => {
        queryWaitSize()
          .then((response) => {
            this.waitSize = response.data
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 排序
    sortChange(data) {
      if (data.order === 'ascending') {
        this.asc = data.prop
        this.desc = ''
      } else if (data.order == 'descending') {
        this.asc = ''
        this.desc = data.prop
      } else {
        this.asc = ''
        this.desc = ''
      }
      this.getTableData()
    },
    // 过滤
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      if (row === 'mainClass') {
        this.mainClassFilter = filters.mainClass
      } else if (row === 'subClass') {
        this.tasksubclassFilter = filters.subClass
      } else if (row == 'scheduleState') {
        this.scheduleStateFilter = filters.scheduleState
      } else if (row == 'taskState') {
        this.taskStateFilter = filters.taskState
      }
      this.page.currentpage = 1
      this.getTableData()
    },
    filterMethod(value, row) {
      return true
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getTableData()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getTableData()
    },
    handleMore(row) {
      this.targetList = row.writeDataSource || []
      this.targetVisible = true
    },
    // 新增
    handleAdd() {
      this.$router.push({
        name: 'accessTaskConfig',
      })
    },
    //列表选中初始化
    rowKey(row) {
      return row.id
    },
    // 启动
    handleStart() {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.$confirm('是否启动当前选中的任务?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.startTask()
        })
        .catch(() => {})
    },
    startTask() {
      this.loading = true
      let taskIds = this.multipleSelection.map((item) => item.id)
      taskHandleStart(taskIds)
        .then((response) => {
          this.loading = false
          this.$message.success(response.message)
          this.getTableData()
        })
        .catch(() => {
          this.loading = false
        })
    },
    // 停止
    handleStop() {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.$confirm('是否停止当前选中的任务?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.stopTask()
        })
        .catch(() => {})
    },
    stopTask() {
      this.loading = true
      let taskIds = this.multipleSelection.map((item) => item.id)
      return new Promise((resolve, reject) => {
        taskHandleStop(taskIds)
          .then((response) => {
            this.loading = false
            this.$message.success(response.message)
            this.getTableData()
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 排队队列管理
    goQueue() {
      this.$router.push({
        name: 'queueManage',
      })
    },
    // 编辑
    handleEdit(row) {
      if (this.disabledEdit) {
        return
      }

      this.$router.push({
        name: 'accessTaskConfig',
        query: {
          taskId: row.id,
          isOpen: row.scheduleState
            ? row.scheduleState.indexOf('已启动') !== -1
            : false,
        },
      })
    },
    // 复制
    handleCopy(row, index) {
      if (this.disabledAdd) {
        return
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        taskHandleCopy({ taskId: row.id })
          .then((response) => {
            this.loading = false
            this.$message.success('复制成功！')
            this.accessTableData.splice(index + 1, 0, response.data)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 重置
    handleReset(row) {
      if (!row.isIncrement) {
        return
      }
      if (this.disabledEdit) {
        return
      }
      Object.assign(this.rowData, {
        id: row.id,
        currentInc: '',
        initInc: '',
        incrementFieldType: '',
        incrementValueExpression: '',
        setInc: '',
        incrementLowerLimit: '',
      })
      this.resetVisible = true
      this.resetLoading = true
      this.resetRadio = '3'
      this.resetTime = []

      this.currentDataPage = 1
      this.pageDataSize = 20
      this.taskHandleGetIncInfo()
      this.queryBatchIncrementRecordPage()
    },
    taskHandleGetIncInfo() {
      let params = {
        taskId: this.rowData.id,
      }
      return new Promise((resolve, reject) => {
        taskHandleGetIncInfo(params)
          .then((response) => {
            Object.assign(this.rowData, {
              currentInc: response.data.currentInc || '',
              initInc: response.data.initInc || '',
              incrementFieldType: response.data.incrementFieldType || '',
            })
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 每页展示条数选择
    handleDataSizeChange(val) {
      this.pageDataSize = val
      this.currentDataPage = 1
      this.queryBatchIncrementRecordPage()
    },
    // 分页
    handleDataCurrentChange(val) {
      this.currentDataPage = val
      this.queryBatchIncrementRecordPage()
    },

    queryBatchIncrementRecordPage(startTime = '', endTime = '') {
      let params = {
        jobId: this.rowData.id,
        startTime: startTime,
        endTime: endTime,
        pageNum: this.currentDataPage,
        pageSize: this.pageDataSize,
      }
      return new Promise((resolve, reject) => {
        queryBatchIncrementRecordPage(params)
          .then((response) => {
            this.resetLoading = false
            this.tableData = response.data.list || []
            this.totalDataCount = response.data.total
            // 默认选中第一行数据
            if (this.currentDataPage === 1 && this.tableData.length > 0) {
              this.$refs.singleTable.setCurrentRow(this.tableData[0])
              this.rowData.incrementLowerLimit =
                this.tableData[0].incrementLowerLimit
            }
          })
          .catch((error) => {
            this.resetLoading = false
            reject(error)
          })
      })
    },
    searchTable() {
      this.currentDataPage = 1
      this.pageDataSize = 20

      let startTime =
        this.resetTime && this.resetTime.length > 0 ? this.resetTime[0] : ''
      let endTime =
        this.resetTime && this.resetTime.length > 1 ? this.resetTime[1] : ''
      this.queryBatchIncrementRecordPage(startTime, endTime)
    },
    handleCurrentRow(row) {
      if (this.resetRadio == 3) {
        this.rowData.setInc = (row && row.incSymbol) || ''
      }
    },
    resetConfirm() {
      if (
        (this.resetRadio == '2' || this.resetRadio == '3') &&
        !this.rowData.setInc
      ) {
        this.$message.warning('增量值不能为空')
        return
      }
      let params = {
        id: this.rowData.id,
        setInc: this.rowData.setInc,
      }
      return new Promise((resolve, reject) => {
        taskHandleResetInc(params)
          .then(() => {
            this.resetLoading = false
            this.$message.success('重置成功')
            this.closeDialog()
          })
          .catch((error) => {
            this.resetLoading = false
            reject(error)
          })
      })
    },
    closeDialog() {
      this.resetVisible = false
    },

    // 历史实例管理
    goHistory(row) {
      if (this.disabledQuery) {
        return
      }
      this.$router.push({
        name: 'historicalInstanceManage',
        query: {
          jobName: row.jobName,
        },
      })
    },
    pointToSpanFn() {
      if (this.disabledAdd && this.disabledEdit) {
        return
      }
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }

      const arr = ['执行中', '排队', '取消中', '已删除']

      // 执行中、排队中、取消中、已删除  这些补鞥呢立即执行
      const sItem = this.multipleSelection.find((item) =>
        arr.includes(item.taskState)
      )

      if (sItem) {
        this.$message.warning(
          '执行中、排队中、取消中、已删除  这些不能立即执行'
        )
        return
      }

      const taskIds = this.multipleSelection.map((item) => item.id)

      pointToSpan(taskIds).then(() => {
        this.$message.success('任务启动成功')
        this.searchHandle()
      })
    },
    // 更多
    handleCommand(val) {
      if (val === 'pointToSpan') {
        this.pointToSpanFn()
        return
      }
      // 删除
      if (val == 'delete') {
        if (this.disabledDel) {
          return
        }
        if (this.multipleSelection.length <= 0) {
          this.$message.warning('请至少选择一条数据进行操作')
          return
        }
        this.$confirm('是否删除当前选中的记录?', '删除', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'error',
        })
          .then(() => {
            this.handleDeleteAll()
          })
          .catch(() => {})
      }
      // 下载
      else {
        this.taskHandleDownExecuteInfo()
      }
    },
    handleDeleteAll() {
      let taskIds = this.multipleSelection.map((item) => item.id)
      return new Promise((resolve, reject) => {
        taskHandleDelete(taskIds)
          .then(() => {
            this.loading = false
            this.$message.success('删除成功')
            this.getTableData()
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    taskHandleDownExecuteInfo() {
      let params = {
        scheduleStartTime:
          this.scheduleTime && this.scheduleTime.length > 0
            ? this.scheduleTime[0] + ' ' + '00:00:00'
            : '',
        scheduleEndTime:
          this.scheduleTime && this.scheduleTime.length > 0
            ? this.scheduleTime[1] + ' ' + '23:59:59'
            : '',
        queryFieldType: this.queryFieldType,
        queryInfo: this.queryInfo,
        mainClass: this.mainClassFilter.join(','),
        subClass: this.tasksubclassFilter.join(','),
        scheduleState: this.scheduleStateFilter.join(','),
        taskState: this.taskStateFilter.join(','),
        asc: this.asc,
        desc: this.desc,
        pageNum: this.page.currentpage,
        pageSize: this.page.pagesize,
        idList: this.multipleSelection.map((item) => item.id),
      }
      return new Promise((resolve, reject) => {
        taskHandleDownExecuteInfo(params)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = '数据接入.xlsx'
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.mr-6 {
  margin-right: 6px;
}
.data-access {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;

  .search-bar {
    display: flex;
    justify-content: space-between;
  }

  .data-access-content {
    width: 100%;
    height: 100%;
    padding: 15px;
    background-color: #ffffff;
    border-radius: 4px;
  }

  .input-line {
    // padding-left: 80px;
    margin-bottom: 10px;

    span {
      display: inline-block;
      width: 185px;
    }
  }

  .radio-line {
    .el-radio {
      margin-bottom: 12px;
    }

    .el-radio__label {
      span {
        display: inline-block;
        width: 180px;
      }
    }
  }

  .dot-title {
    height: 22px;
    line-height: 22px;
    font-size: 14px;
    color: #141736;
    font-weight: bold;
    margin-bottom: 10px;

    &::before {
      content: '';
      display: inline-block;
      width: 8px;
      height: 8px;
      background-color: #00c2de;
      border-radius: 50%;
      vertical-align: middle;
      margin-right: 10px;
    }
  }

  .fieldSpan {
    display: inline-block;
    vertical-align: middle;
    width: calc(100% - 50px);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .fieldRow {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .fieldSpan {
      width: calc(100% - 46px);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    i {
      cursor: pointer;

      &:hover {
        color: #00c2de;
      }
    }
  }

  .dot {
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    vertical-align: middle;
    margin-right: 5px;
  }

  .dot1 {
    background-color: #00de7d;
  }

  .dot2 {
    background-color: #ff5959;
  }

  .dot3 {
    background-color: #00c2de;
  }

  .dot4 {
    background-color: #f2ab46;
  }

  /deep/ .el-dropdown-menu__item {
    text-align: center;
  }
  .cursor-not-allow + .cursor-not-allow {
    margin-left: 10px !important;
  }
}

.dot-sec {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-bottom: 10px;
  .radio-line {
    display: flex;
    flex: 0 0 200px;
    width: 200px;
  }
  .dot-sec-right {
    padding-bottom: 20px;
    display: flex;
    flex: 1;
    width: calc(100% - 210px);
  }
}
</style>

<style>
.zlz-dialog .el-dialog__body {
  max-height: 518px;
  overflow-y: auto;
  padding: 20px 40px 20px 20px;
}

/deep/ .zlz-dialog .el-dialog {
  width: 600px;
  min-width: 600px;
  height: 620px;
  display: flex;
  flex-direction: column;
  position: absolute;
  margin: 0 !important;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-height: calc(100% - 60px);
  max-width: calc(100% - 60px);
}

.text-green {
  color: #00de7d !important;
}

.text-red {
  color: #ff5959 !important;
}
.text-blue {
  color: #00c2de !important;
}
.text-yellow {
  color: #f2ab46 !important;
}
</style>
