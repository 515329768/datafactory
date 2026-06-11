<template>
  <el-card
    class="box-card cardClass"
    shadow="never"
    style="overflow-y: hidden"
    body-style="padding:0px;"
  >
    <div class="content-wrap">
      <div class="main-content">
        <div class="task-btn-and-search mb-m">
          <simple-search
            @suggestions="dataNameSuggestions"
            @search="search"
            @handleEnterKey="search"
            placehodlerContent="请输入要搜索内容"
          ></simple-search>
          <div>
            <el-button size="small" @click="addTask">新增</el-button>
            <simple-button
              buttonValue="删除"
              buttonType="deleteBut"
              @beforeDelete="beforeDelete"
              @handleDelete="handleDeleteTask"
            />
            <el-button size="small" @click="startOrStopTask('startTask')"
              >启动</el-button
            >
            <el-button
              size="small"
              @click="startOrStopTask('startTaskIgnoreTrigger')"
              >立即启动</el-button
            >
            <el-button size="small" @click="startOrStopTask('stopTask')"
              >停止</el-button
            >
            <!-- <simple-button buttonValue="导出" buttonType="defaultBut" @handleClick="exportTask"></simple-button>
                  <simple-button buttonValue="导入" buttonType="importBut" :uploadUrl="uploadAction" @fileUploadSuccess="fileUploadSuccess" ></simple-button> -->
          </div>
        </div>

        <div class="cont-table">
          <!-- :style="{overflow:'auto',height:tableHeight}" :max-height="tableHeight" -->
          <el-table
            class="table-lined task-table"
            ref="multipleTable"
            tooltip-effect="light"
            v-loading="loading"
            :data="taskTableData"
            @filter-change="filterTaskTypeChange"
            :height="tableHeight"
            border
            @sort-change="sortChangeTable"
            @selection-change="handleSelectionChange"
          >
            <el-table-column type="selection" align="center" label="全选" />
            <el-table-column
              prop="dataName"
              min-width="110"
              align="center"
              label="数据资源名称"
              show-overflow-tooltip
            />
            <el-table-column
              prop="taskStatus"
              min-width="120"
              column-key="taskStatus"
              align="center"
              label="任务状态"
              :filters="[
                { text: '已启动', value: 'start' },
                { text: '未启动', value: 'stop' },
                { text: '执行成功', value: 'success' },
                { text: '执行中', value: 'executing' },
                { text: '执行失败', value: 'fail' },
              ]"
            >
              <template #default="scope">
                <el-tooltip
                  placement="top"
                  v-if="
                    scope.row.taskStatus === 'fail' &&
                    scope.row.reportExceptionInfo !== null &&
                    scope.row.reportExceptionInfo !== ''
                  "
                >
                  <template #content><div>
                    <span
                      v-if="
                        scope.row.reportExceptionInfo.ifBusinessInfoException
                      "
                      >业务合理性执行失败：{{
                        scope.row.reportExceptionInfo.businessInfo
                      }}<br
                    /></span>
                    <span
                      v-if="scope.row.reportExceptionInfo.ifCombineException"
                      >在合并时发生错误：{{
                        scope.row.reportExceptionInfo.combine
                      }}<br
                    /></span>
                    <span
                      v-if="scope.row.reportExceptionInfo.ifDataUniqueException"
                      >数据唯一性执行失败：{{
                        scope.row.reportExceptionInfo.dataUniqueInfo
                      }}<br
                    /></span>
                    <span v-if="scope.row.reportExceptionInfo.ifETLException"
                      >ETL执行失败：{{ scope.row.reportExceptionInfo.etlInfo
                      }}<br
                    /></span>
                    <span
                      v-if="
                        scope.row.reportExceptionInfo
                          .ifPrimaryKeyUniqueException
                      "
                      >主键唯一性执行失败：{{
                        scope.row.reportExceptionInfo.primaryKeyUnique
                      }}<br
                    /></span>
                    <span v-if="scope.row.reportExceptionInfo.ifParseException"
                      >解析程序执行失败：{{ scope.row.reportExceptionInfo.parse
                      }}<br
                    /></span>
                  </div></template>
                  <span style="color: #f47171">执行失败</span>
                </el-tooltip>
                <span
                  v-else
                  :style="{
                    color:
                      scope.row.taskStatus === 'stop'
                        ? '#606266'
                        : scope.row.taskStatus === 'start'
                        ? '#409eff'
                        : scope.row.taskStatus === 'success'
                        ? '#409eff'
                        : scope.row.taskStatus === 'executing'
                        ? '#23b45d'
                        : '#f47171',
                  }"
                  >{{
                    scope.row.taskStatus === 'stop'
                      ? '未启动'
                      : scope.row.taskStatus === 'start'
                      ? '已启动'
                      : scope.row.taskStatus === 'success'
                      ? '执行成功'
                      : scope.row.taskStatus === 'executing'
                      ? '执行中'
                      : '执行失败'
                  }}
                </span>
              </template>
            </el-table-column>
            <el-table-column
              prop="taskType"
              min-width="120"
              column-key="taskType"
              align="center"
              label="数据来源"
              :filters="[
                { text: '数据库', value: 'offline' },
                { text: '文件', value: 'online' },
              ]"
            >
              <template #default="scope">
                <span>{{
                  scope.row.taskType === 'offline' ? '数据库' : '文件'
                }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="dataSourceType"
              min-width="120"
              column-key="dataSourceType"
              align="center"
              label="存储位置"
              :filters="[
                { text: 'ORACLE', value: 'ORACLE' },
                { text: 'HIVE', value: 'HIVE' },
                { text: 'ODPS', value: 'ODPS' },
                { text: 'FTP', value: 'FTP' },
              ]"
            >
            </el-table-column>
            <el-table-column
              prop="taskCreateTimeStr"
              min-width="180"
              align="center"
              sortable="custom"
              label="任务创建时间"
            />
            <el-table-column
              prop="reportCreateTimeStr"
              min-width="180"
              align="center"
              sortable="custom"
              label="最新报告时间"
            />

            <el-table-column
              prop="reportResult"
              min-width="120"
              column-key="reportResult"
              align="center"
              label="报告结果"
              :filters="[
                { text: '不合格', value: 'miss' },
                { text: '合格', value: 'pass' },
                { text: '未处置', value: 'isNull' },
              ]"
            >
              <template #default="scope">
                <span
                  :style="{
                    color:
                      scope.row.reportResult === 'miss'
                        ? '#f47171'
                        : scope.row.reportResult === 'pass'
                        ? '#409eff'
                        : '#606266',
                  }"
                  >{{
                    scope.row.reportResult === 'miss'
                      ? '不合格'
                      : scope.row.reportResult === 'pass'
                      ? '合格'
                      : '未处置'
                  }}
                </span>
              </template>
            </el-table-column>
            <el-table-column
              prop="reportLink"
              align="center"
              label="报告链接"
              width="80"
            >
              <template #default="scope">
                <el-icon class="checkTask active"><el-icon-view /></el-icon>
                <el-icon class="checkTask"><el-icon-view /></el-icon>
              </template>
            </el-table-column>
            <el-table-column
              fixed="right"
              label="操作"
              width="80"
              align="center"
            >
              <template #default="scope">
                <el-icon class="icon-op"><el-icon-edit /></el-icon>
                <el-icon class="icon-op" style="margin-left: 10px"
                  ><el-icon-delete
                /></el-icon>
              </template>
            </el-table-column>
          </el-table>
          <div style="text-align: right; padding: 10px 0">
            <el-pagination
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              :current-page="currentPage"
              :page-sizes="pageSizes"
              :page-size="pageSize"
              layout="total, sizes, prev, pager, next, jumper"
              :total="totalCount"
            >
            </el-pagination>
          </div>
        </div>
      </div>
    </div>

    <!-- 确认删除dialog 本地数据表格和接入数据表格可以复用 -->
    <el-dialog
      title="确认删除"
      v-model="deleteDialogVisible"
      :close-on-click-modal="false"
      width="30%"
    >
      <span>确定删除</span>
      <template #footer><span class="dialog-footer">
        <el-button @click="deleteDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleOneRowDelete(currentRow)"
          >确 定</el-button
        >
      </span></template>
    </el-dialog>
  </el-card>
</template>

<script>
import {
  View as ElIconView,
  Edit as ElIconEdit,
  Delete as ElIconDelete,
} from '@element-plus/icons'
// import NavSearch from "../components/searchMenuDataquality/index";
import NavSearch from '../components/searchMenuDataquality/treeData'
import InceptTree from '../components/searchMenuDataquality/inceptTree'
import SearchInput from '@/components/SearchInpDataquality'
import SimpleButton from '@/components/commons/simplebutton'
import SimpleSearch from '@/components/commons/simplesearch'
import BaseUrl from '@/utils/baseUrl'
import {
  dataResourceList,
  taskInfoList,
  startOrStopTask,
  deleteTask,
  taskInfoListByReularID,
  getTaskStatus,
} from '@/api/task'
export default {
  components: {
    NavSearch,
    InceptTree,
    SearchInput,
    'simple-button': SimpleButton,
    'simple-search': SimpleSearch,
    ElIconView,
    ElIconEdit,
    ElIconDelete,
  },
  name: 'reportTaskManagePage',
  data() {
    return {
      userId: '',
      userName: '',
      sortTableDict: {
        column: 'taskCreateTime',
        order: 'desc',
      },
      intervalID: '',
      regularName: '',
      taskTableData: [], //table数据
      currentRow: {}, //当前选中的行
      loading: false, //table loading
      loading3: false, //搜索框
      addVis: false,
      currentPage: 1,
      pageSize: 20,
      pageSizes: [10, 20, 30, 50, 100],
      totalCount: 0,
      inputVal: '',
      searchList: [],
      searchValue: '',
      multipleSelection: [],
      activeName: 'organization',
      deleteDialogVisible: false,
      currentInputValue: '',
      // uploadAction:BaseUrl.importTaskURL,
      filterCondition: {
        //过滤条件
        taskStatusFilters: '', //任务状态的过滤条件
        taskTypeFilters: '', //数据来源的过滤条件
        dbTypeFilters: '', //数据库类型的过滤条件
        reportResults: '', //报告结果的过滤条件
      },
      dataCommonConfigId: '',
    }
  },
  beforeDestroy() {
    window.clearInterval(this.intervalID) //跳转前将任务的定时调度关闭掉
    this.intervalID = null
  },
  mounted() {
    this.userId = sessionStorage.getItem('userId')
    let _this = this

    this.intervalID = window.setInterval(() => {
      _this.getTaskStatus(
        _this.currentPage,
        _this.pageSize,
        _this.currentInputValue,
        _this.filterCondition.taskStatusFilters,
        _this.filterCondition.taskTypeFilters,
        _this.filterCondition.dbTypeFilters,
        _this.regularName
      )
    }, 60000) //1分钟调一次
    // sessionStorage.getItem('editTask')
    // sessionStorage.removeItem('editTaskID')
    // sessionStorage.clear()
    // sessionStorage.setItem('linkTaskId',row.regularName)

    if (sessionStorage.getItem('ruleConfigID')) {
      this.regularName = sessionStorage.getItem('ruleConfigID')
      sessionStorage.removeItem('ruleConfigID')
    } else {
      this.regularName = ''
    }
    if (sessionStorage.getItem('dataCommonConfigId')) {
      this.dataCommonConfigId = sessionStorage.getItem('dataCommonConfigId')
    } else {
      this.dataCommonConfigId = ''
    }
    if (sessionStorage.getItem('taskName')) {
      this.currentInputValue = sessionStorage.getItem('taskName')
      sessionStorage.removeItem('taskName')
    } else {
      this.currentInputValue = ''
    }
    if (this.$route.query.jumpType == 'tableResource') {
      //表资产那边跳转过来的
      _this.currentInputValue = this.$route.query.tableId
        ? this.$route.query.tableId
        : this.$route.query.tableNameEn
    }

    this.filterCondition.taskStatusFilters = this.$route.query.taskStatus

    this.getTaskInfoList_new(
      1,
      20,
      _this.currentInputValue,
      this.filterCondition.taskStatusFilters
        ? this.filterCondition.taskStatusFilters
        : '',
      '',
      '',
      this.regularName,
      this.dataCommonConfigId
    )
  },
  methods: {
    initPageBaseInfo() {
      if (
        sessionStorage.getItem('userName') == undefined ||
        sessionStorage.getItem('userName') == null
      ) {
        this.userName = ''
      } else {
        this.userName = sessionStorage.getItem('userName')
      }
      console.log('userName:' + this.userName)
      if (
        sessionStorage.getItem('userId') == undefined ||
        sessionStorage.getItem('userId') == null
      ) {
        this.userId = ''
      } else {
        this.userId = sessionStorage.getItem('userId')
      }
      console.log('userId:' + this.userId)
    },
    sortChangeTable(data) {
      //点击的排序的字段
      let column = data.prop
      let order = data.order
      this.sortTableDict.column = column
      if (this.sortTableDict.column == 'taskCreateTimeStr') {
        this.sortTableDict.column = 'taskCreateTime'
      }
      if (this.sortTableDict.column == 'reportCreateTimeStr') {
        this.sortTableDict.column = 'reportCreateTime'
      }
      if (order === 'ascending') {
        this.sortTableDict.order = 'asc'
      } else if (order === 'descending') {
        this.sortTableDict.order = 'desc'
      } else {
        //初始化
        this.sortTableDict.column = 'reportCreateTime'
        this.sortTableDict.order = 'desc'
      }
      this.getTaskInfoList_new(
        1,
        this.pageSize,
        this.currentInputValue,
        this.filterCondition.taskStatusFilters,
        this.filterCondition.taskTypeFilters,
        this.filterCondition.dbTypeFilters,
        '',
        this.dataCommonConfigId
      )
    },
    handleOneRowDelete(row) {
      this.$confirm('是否删除当前选中的记录?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }).then(() => {
        let params = {
            startTaskList: [
              {
                taskID: row.taskID,
                type: row.taskType,
                taskName: row.dataName,
                sourceID: row.sourceID,
              },
            ],
            userId: this.userId,
          },
          _this = this
        _this.loading = true
        deleteTask(params)
          .then((response) => {
            _this.loading = false
            _this.$message.success(response.message)
            _this.getTaskInfoList_new(
              this.currentPage,
              this.pageSize,
              this.currentInputValue,
              this.filterCondition.taskStatusFilters,
              this.filterCondition.taskTypeFilters,
              this.filterCondition.dbTypeFilters,
              this.regularName,
              this.dataCommonConfigId
            )
          })
          .catch(() => {
            _this.loading = false
          })
      })
    },
    filterTaskTypeChange(filters) {
      if (this.transformArrayToStr(filters.taskStatus)) {
        this.filterCondition.taskStatusFilters = this.transformArrayToStr(
          filters.taskStatus
        )
      }
      if (this.transformArrayToStr(filters.taskType)) {
        this.filterCondition.taskTypeFilters = this.transformArrayToStr(
          filters.taskType
        )
      }
      if (this.transformArrayToStr(filters.dataSourceType)) {
        this.filterCondition.dbTypeFilters = this.transformArrayToStr(
          filters.dataSourceType
        )
      }
      if (this.transformArrayToStr(filters.reportResult)) {
        this.filterCondition.reportResults = this.transformArrayToStr(
          filters.reportResult
        )
      }
      if (filters.taskType != undefined && filters.taskType.length == 0) {
        //数据来源的重置
        this.filterCondition.taskTypeFilters = ''
      }
      if (filters.taskStatus != undefined && filters.taskStatus.length == 0) {
        //任务状态的重置
        this.filterCondition.taskStatusFilters = ''
      }
      if (
        filters.dataSourceType != undefined &&
        filters.dataSourceType.length == 0
      ) {
        //存储位置的重置
        this.filterCondition.dbTypeFilters = ''
      }
      if (
        filters.reportResult != undefined &&
        filters.reportResult.length == 0
      ) {
        //报告结果的重置
        this.filterCondition.reportResults = ''
      }
      this.getTaskInfoList_new(
        1,
        this.pageSize,
        this.currentInputValue,
        this.filterCondition.taskStatusFilters,
        this.filterCondition.taskTypeFilters,
        this.filterCondition.dbTypeFilters,
        '',
        this.dataCommonConfigId
      )
    },
    transformArrayToStr(array) {
      //将数据转换成字符串，中间用逗号隔开
      let result = ''
      if (array === undefined || array.length === 0) {
        return result
      }
      array.forEach((element) => {
        result += element + ','
      })
      return result.substring(0, result.length - 1)
    },
    getTaskStatus(
      currentPage = 1,
      pageSize = 20,
      searchCondition = '',
      taskStatusFilters = '',
      taskTypeFilters = '',
      dbTypeFilters = '',
      regularName = ''
    ) {
      let param = {
          currentPage: currentPage ? currentPage : this.currentPage, //当前页
          pageSize: pageSize ? pageSize : this.pageSize, //每页的大小
          taskType: taskTypeFilters,
          taskStatus: taskStatusFilters,
          dbType: dbTypeFilters,
          dataResourceName: searchCondition, //用户输入的需要查找的数据资源名称
          regularName: regularName, //规则名称
          userId: this.userId,
        },
        _this = this
      getTaskStatus(param).then((response) => {
        //遍历当前的任务，将任务状态改掉
        let resultList = response.data.list
        _this.taskTableData.forEach((e) => {
          resultList.forEach((e2) => {
            if (e.taskID == e2.taskID) {
              e.taskStatus = e2.taskStatus //将e中状态修改掉.
              e.reportCreateTimeStr = e2.reportCreateTimeStr
              this.taskTableData[e.seq - 1] = e
            }
          })
        })
      })
    },

    getTaskInfoList_new(
      currentPage = 1,
      pageSize = 20,
      searchCondition = '',
      taskStatusFilters = '',
      taskTypeFilters = '',
      dbTypeFilters = '',
      regularName = '',
      dataCommonConfigId = ''
    ) {
      let param = {
          currentPage: currentPage ? currentPage : this.currentPage, //当前页
          pageSize: pageSize ? pageSize : this.pageSize, //每页的大小
          taskType: taskTypeFilters,
          taskStatus: taskStatusFilters,
          dbType: dbTypeFilters,
          dataResourceName: searchCondition, //用户输入的需要查找的数据资源名称
          regularName: regularName, //规则名称
          dataCommonConfigId: dataCommonConfigId,
          sortName: this.sortTableDict.column,
          sortOrder: this.sortTableDict.order,
          reportResult: this.filterCondition.reportResults,
          userId: this.userId,
          userName: this.userName,
        },
        _this = this
      _this.loading = true
      console.log('参数是:', param)
      return new Promise((resolve, reject) => {
        taskInfoList(param)
          .then((response) => {
            _this.taskTableData = response.data.list
            _this.totalCount = response.data.total

            _this.loading = false
            resolve(response)
          })
          .catch((error) => {
            _this.loading = false
            reject(error)
          })
      })
    },
    dataNameSuggestions(queryString, cb) {
      //queryString查询的字符串，cb：回调函数
      let params = {
        currentValue: queryString,
        type: '',
        limit: '100',
      }
      return new Promise((resolve, reject) => {
        dataResourceList(params).then((response) => {
          cb(response.data)
        })
      })
    },
    changeTab() {
      if (this.activeName === 'organization') {
        this.$refs.organizationTree.handleTab(this.activeName, '', 'clear')
      } else {
        this.$refs.originTree.handleTab(this.activeName, '', 'clear')
      }
    },
    updateTreeTable(data, node, tabType) {
      this.$refs.searchInp.inputVal = ''
    },
    refreshTreeData() {
      this.searchValue = ''
      let linkTaskId = sessionStorage.getItem('linkTaskId')
      if (linkTaskId) {
        //如果是规则连接进来的，则需要展示所有有关的任务
        this.getTaskInfoListByReularID(1, 1000, linkTaskId)
        sessionStorage.removeItem('linkTaskId')
      } else {
        this.getTaskInfoList(1, 20, '')
      }
    },
    handleOneRowEdit(row) {
      //修改
      sessionStorage.setItem('editTask', JSON.stringify(row))
      let params = {
        taskID: row.taskID,
        operateType: 'update',
        reportLink: row.reportLink,
        dataSourceType: row.dataSourceType,
      }
      window.clearInterval(this.intervalID) //跳转前将任务的定时调度关闭掉
      this.$router.push({
        name: 'realTime',
        query: params,
      })
    },

    getTaskInfoListByReularID(currentPage, pageSize, regularID) {
      let _this = this
      let param = {
        regularID: regularID,
        currentPage: currentPage,
        pageSize: pageSize,
      }
      _this.loading = true
      return new Promise((resolve, reject) => {
        taskInfoListByReularID(param)
          .then((response) => {
            _this.loading = false
            _this.taskTableData = [...response.data.data]
            _this.totalCount = response.data.total
            resolve(response)
          })
          .catch((error) => {
            _this.loading = false
            reject(error)
          })
      })
    },

    getTaskInfoList(
      currentPage = 1,
      pageSize = 20,
      dataResourceName = '',
      type = ''
    ) {
      let _this = this
      let param = {
        currentPage: currentPage ? currentPage : _this.currentPage, //当前页
        pageSize: pageSize ? pageSize : _this.pageSize, //每页的大小
        type: type,
        dataResourceName: dataResourceName, //用户输入的需要查找的数据资源名称
      }
      _this.loading = true
      return new Promise((resolve, reject) => {
        taskInfoList(param)
          .then((response) => {
            _this.loading = false
            _this.taskTableData = response.data.list
            _this.totalCount = response.data.total
            resolve(response)
          })
          .catch((error) => {
            _this.loading = false
            reject(error)
          })
      })
    },
    uuid() {
      var s = []
      var hexDigits = '0123456789abcdef'
      for (var i = 0; i < 36; i++) {
        s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1)
      }
      s[14] = '4' // bits 12-15 of the time_hi_and_version field to 0010
      s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1) // bits 6-7 of the clock_seq_hi_and_reserved to 01
      s[8] = s[13] = s[18] = s[23] = ''

      var uuid = s.join('')
      return uuid
    },
    addTask() {
      let uuid = this.uuid()
      let params = {
        taskID: uuid,
        operateType: 'add',
      }
      window.clearInterval(this.intervalID) //跳转前将任务的定时调度关闭掉
      this.$router.push({
        name: 'realTime',
        query: params,
      })
    },
    beforeDelete(callBack) {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        callBack(false)
        return
      }
      callBack(true)
    },

    /** 删除任务 */
    handleDeleteTask() {
      let params = {
          startTaskList: this.multipleSelection.map((item) => {
            return {
              taskID: item.taskID,
              type: item.taskType,
              taskName: item.dataName,
              sourceID: item.sourceID,
            }
          }),
          userId: this.userId,
        },
        _this = this
      this.loading = true
      return new Promise((resolve, reject) => {
        deleteTask(params)
          .then((response) => {
            _this.loading = false
            _this.$message.success(response.message)
            _this.getTaskInfoList(
              this.currentPage,
              this.pageSize,
              this.currentInputValue,
              this.filterCondition.taskStatusFilters,
              this.filterCondition.taskTypeFilters,
              this.filterCondition.dbTypeFilters,
              this.regularName,
              this.dataCommonConfigId
            )
            _this.currentPage = 1
            resolve(response)
          })
          .catch(() => {
            _this.loading = false
          })
      })
    },
    startOrStopTask(type) {
      let _this = this
      if (_this.multipleSelection.length > 0) {
        let params = {
          startTaskList: _this.multipleSelection.map((item) => {
            return { taskID: item.taskID, type: item.taskType }
          }),
          type: type,
        }
        _this.loading = true
        return new Promise((resolve, reject) => {
          startOrStopTask(params)
            .then((response) => {
              _this.loading = false
              _this.$message.success(response.message)
              _this.getTaskInfoList_new(
                this.currentPage,
                this.pageSize,
                this.currentInputValue,
                this.filterCondition.taskStatusFilters,
                this.filterCondition.taskTypeFilters,
                this.filterCondition.dbTypeFilters,
                this.regularName,
                this.dataCommonConfigId
              )
              resolve(response)
            })
            .catch(() => {
              _this.loading = false
            })
        })
      } else {
        _this.$message.error('请至少选择一条数据进行操作')
        return
      }
    },
    linkReporter(row) {
      window.clearInterval(this.intervalID) //跳转前将任务的定时调度关闭掉
      sessionStorage.setItem('reportLink', JSON.stringify(row))
      this.$router.push({
        name: 'reportManage',
      })
    },
    /*分页*/
    handleSizeChange(val) {
      this.pageSize = val
      this.getTaskInfoList_new(
        this.currentPage,
        this.pageSize,
        this.currentInputValue,
        this.filterCondition.taskStatusFilters,
        this.filterCondition.taskTypeFilters,
        this.filterCondition.dbTypeFilters,
        this.regularName,
        this.dataCommonConfigId
      )
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.getTaskInfoList_new(
        this.currentPage,
        this.pageSize,
        this.currentInputValue,
        this.filterCondition.taskStatusFilters,
        this.filterCondition.taskTypeFilters,
        this.filterCondition.dbTypeFilters,
        this.regularName,
        this.dataCommonConfigId
      )
    },
    search(inputVal) {
      this.currentInputValue = inputVal //保存当前搜索的内容
      this.regularName = ''
      this.getTaskInfoList_new(
        this.currentPage,
        this.pageSize,
        inputVal,
        this.filterCondition.taskStatusFilters,
        this.filterCondition.taskTypeFilters,
        this.filterCondition.dbTypeFilters,
        this.regularName,
        this.dataCommonConfigId
      )
    },
    // 获取当前table内容
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    /** 数据项检测表头样式 */
    SJXTitleClass({ row, column, rowIndex, columnIndex }) {
      return 'SJXTitleClass'
    },
    /** 数据项检测--单元格样式 */
    SJXCellClass({ row, column, rowIndex, columnIndex }) {
      return 'SJXCellClass'
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 220 + 'px'
    },
    clickNum() {
      return this.$store.getters.num
    },
  },
  watch: {
    clickNum(val) {
      if (val) {
        this.getTaskInfoList()
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.content-wrap {
  display: flex;
  flex-direction: row;
  height: 100%;
  .main-content {
    width: 100%;
    background-color: #fff;
    margin-top: 0px;
    .task-btn-and-search {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      .btn-group {
        border-radius: 2px;
        border: 1px solid $mainColor;
      }
      .operate-group {
        //增加，停止，启动，删除等图标
        padding-right: 15px;
        padding-top: 2px;
        border: 1px solid #d0d3d9;
        background: #f5f6f7;
        height: 25px;
        img {
          vertical-align: middle;
          width: 15px;
          height: 15px;
          margin-left: 15px;
        }
      }
    }
    .cont-table {
      .checkTask {
        vertical-align: middle;
        text-align: center;
        font-size: 16px;
        color: #606266;
        width: 100%;
        height: 100%;
        &.active {
          cursor: pointer;
          color: $mainColor;
        }
      }
    }
  }
}
.cardClass {
  padding: 15px;
  border: 0;
  border-radius: 0;
}
</style>

<style lang="scss">
.el-tooltip__popper {
  max-width: 800px;
  line-height: 18px;
}
</style>
