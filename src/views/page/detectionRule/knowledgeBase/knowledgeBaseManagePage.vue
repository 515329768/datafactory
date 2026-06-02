<template>
  <div class="know-ledge-page-box">
    <el-card class="box-card cardClass" shadow="never">
      <div class="content-wrap">
        <div class="main-content">
          <div class="konw-cont-menu mb-m">
            <simple-search
              @suggestions="dataNameSuggestions"
              placehodlerContent="请输入数据名、表名、协议名称"
              @search="search"
              @handleEnterKey="search"
            ></simple-search>
            <div>
              <el-button size="small" @click="addManagement">新增</el-button>
              <el-button size="small" @click="beforeDelete">删除</el-button>
              <simple-button
                buttonValue="导入"
                buttonType="importBut"
                :uploadUrl="importAction"
                @fileUploadSuccess="fileUploadSuccess"
                style="margin: 0 10px"
              ></simple-button>
              <el-button size="small" @click="onExport">导出</el-button>
              <el-button size="small" @click="batchCreateTask"
                >批量检测</el-button
              >
            </div>
          </div>
          <div class="cont-table">
            <el-table
              class="my-table task-table"
              border
              ref="standardTable"
              :data="standardDataList"
              tooltip-effect="light"
              :height="tableHeight"
              v-loading="onlineTableLoading"
              @selection-change="selectionChange"
              @sort-change="sortChangeTable"
              @filter-change="standardFilterChange"
            >
              <el-table-column
                type="selection"
                align="center"
              ></el-table-column>
              <el-table-column
                prop="tableNameZh"
                align="center"
                min-width="110"
                show-overflow-tooltip
                label="引用预配规则"
              ></el-table-column>
              <el-table-column
                prop="tableNameEn"
                align="center"
                min-width="100"
                show-overflow-tooltip
                label="表英文名"
              ></el-table-column>
              <el-table-column
                prop="tableId"
                align="center"
                min-width="100"
                show-overflow-tooltip
                label="协议编码"
              ></el-table-column>
              <el-table-column
                min-width="120"
                prop="organization"
                align="center"
                show-overflow-tooltip
                label="组织分类"
                column-key="organization"
                :filters="filterOrganizeMethods"
                :filter-method="filterAssociatedTask"
                filter-placement="bottom-end"
                :filter-multiple="true"
              ></el-table-column>
              <el-table-column
                min-width="120"
                prop="origin"
                align="center"
                show-overflow-tooltip
                label="来源分类"
                column-key="origin"
                :filters="filterOriginMethods"
                :filter-method="filterAssociatedTask"
                filter-placement="bottom-end"
                :filter-multiple="true"
              ></el-table-column>
              <el-table-column
                prop="configTimeStr"
                align="center"
                show-overflow-tooltip
                label="配置时间"
                sortable="custom"
                min-width="120"
              ></el-table-column>
              <el-table-column
                min-width="120"
                prop="configUser"
                align="center"
                show-overflow-tooltip
                label="配置人员"
                column-key="configUser"
                :filters="configUserMethods"
                :filter-method="filterAssociatedTask"
                filter-placement="bottom-end"
                :filter-multiple="true"
              ></el-table-column>
              <el-table-column
                prop="detectDataNumber"
                align="center"
                show-overflow-tooltip
                label="检测数据项个数"
                min-width="120"
              ></el-table-column>
              <el-table-column
                prop="linkTaskNumber"
                align="center"
                show-overflow-tooltip
                label="关联任务"
              >
                <template slot-scope="scope">
                  <span
                    class="link-class"
                    v-if="scope.row.linkTaskNumber > 0"
                    @click="goToTaskPage(scope.row)"
                    >{{ scope.row.linkTaskNumber }}</span
                  >
                  <span v-else>{{ scope.row.linkTaskNumber }}</span>
                </template>
              </el-table-column>
              <el-table-column
                align="center"
                show-overflow-tooltip
                label="告警设置"
              >
                <template slot-scope="scope">
                  <span
                    v-if="scope.row.alarmId == null || scope.row.alarmId == ''"
                    >配置</span
                  >
                  <span
                    class="link-class"
                    v-else
                    @click="openAlarmSettingDialog(scope.row)"
                    >配置</span
                  >
                </template>
              </el-table-column>
              <el-table-column
                fixed="right"
                label="操作"
                min-width="130"
                align="center"
              >
                <template slot-scope="scope">
                  <el-icon
                    class="link-class"
                    style="margin-left: 10px; cursor: pointer"
                    ><el-icon-edit
                  /></el-icon>
                  <el-icon
                    class="link-class"
                    style="margin-left: 10px; cursor: pointer"
                    ><el-icon-delete
                  /></el-icon>
                  <el-icon
                    class="link-class"
                    style="margin-left: 10px; cursor: pointer"
                    ><el-icon-document-add
                  /></el-icon>
                  <el-popover
                    placement="bottom-end"
                    width="130"
                    trigger="hover"
                  >
                    <el-icon
                      class="link-class"
                      style="margin-left: 10px; cursor: pointer"
                      ><el-icon-edit
                    /></el-icon>
                    <el-icon
                      class="link-class"
                      style="margin-left: 10px; cursor: pointer"
                      ><el-icon-delete
                    /></el-icon>
                    <el-icon
                      class="link-class"
                      style="margin-left: 10px; cursor: pointer"
                      ><el-icon-document-add
                    /></el-icon>
                    <el-icon
                      class="link-class"
                      style="margin-left: 10px; cursor: pointer"
                      ><el-icon-view
                    /></el-icon>
                    <el-icon
                      class="link-class ml-s"
                      style="
                        margin-left: 10px;
                        font-size: 16px;
                        cursor: pointer;
                      "
                      ><el-icon-more
                    /></el-icon>
                  </el-popover>
                </template>
              </el-table-column>
            </el-table>
            <el-pagination
              @size-change="handleTableSizeChange"
              @current-change="handleTableCurrentChange"
              style="text-align: right; margin: 10px 0"
              :current-page="currentPage"
              :page-size="pageSize"
              :page-sizes="pageSizes"
              :total="totalCount"
              layout="total, sizes,prev, pager, next, jumper"
            ></el-pagination>
          </div>
        </div>
      </div>
    </el-card>
    <div class="my-dialog">
      <el-dialog
        title="告警设置"
        :visible.sync="alarmDialogVisible"
        :close-on-click-modal="false"
        width="60%"
      >
        <div
          :style="{
            maxHeight: dialogHeight,
            overflowY: 'auto',
          }"
        >
          <StandTableRuleAlarm @childrenVisable="childrenVisable" />
        </div>
      </el-dialog>
    </div>
    <div
      class="scroller-content"
      @mouseenter="enterVisible"
      @mouseleave="leaveVisible"
    >
      <el-dialog
        title="检测信息"
        :visible.sync="listDialogVisible"
        :close-on-click-modal="false"
        @close="closeListDialogVisible"
      >
        <div class="list-wrap">
          <ul>
            <li v-for="(item, index) in listData" :key="index">
              <div class="list-item">
                <div v-show="index < listData.length - 1" class="line"></div>
                <span class="title-num">{{ index + 1 }}</span>
                <div class="item-txt" :title="item.txt">{{ item.txt }}</div>
              </div>
            </li>
          </ul>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import {
  Edit as ElIconEdit,
  Delete as ElIconDelete,
  DocumentAdd as ElIconDocumentAdd,
  View as ElIconView,
  More as ElIconMore,
} from '@element-plus/icons'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import BaseUrl from '@/utils/baseUrl'
import { ElMessage as Message } from 'element-plus'
import {
  getDataQualityKonwledgeList,
  deleteDataQualityKonwledge,
  dataNameQualitySuggestions,
  getOrganizeFilters,
  getOriginFilters,
  getConfigUserFilters,
  checkTableId,
  createTask,
} from '@/api/dataQualityKnowledge'
import StandTableRuleAlarm from './StandTableRuleAlarm'
export default {
  components: {
    SimpleSearch,
    SimpleButton,
    StandTableRuleAlarm,
    ElIconEdit,
    ElIconDelete,
    ElIconDocumentAdd,
    ElIconView,
    ElIconMore,
  },
  name: 'knowledgeBaseManagePage',
  data() {
    return {
      importAction: BaseUrl.importTableStandardUrl,
      onlineTableLoading: false,
      onlineDiologTableLoading: false,
      standardDataList: [],
      standardDiologDataList: [],
      pageSizes: [10, 20, 30, 50, 100],
      currentPage: 1,
      pageSize: 20,
      totalCount: 20,
      associatedTask: '',
      searchVal: '',
      organizeFilters: '',
      resourceFilters: '',
      configUser: '',
      promiseList: [],
      sortTableDict: {
        column: '',
        order: '',
      },
      exportForm: {
        fileType: 'xls',
      },
      formLabelWidth: '100px',
      multipleSelection: [], //选中的数据
      filterOrganizeMethods: [],
      filterOriginMethods: [],
      configUserMethods: [],
      alarmDialogVisible: false,
      listData: [],
      listDialogVisible: false,
      isHandleFlag: false,
      timer: null,
      userName: '',
      userId: '',
    }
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
    leaveVisible() {
      this.isHandleFlag = false
      let self = this
      this.timer = setTimeout(() => {
        self.closeListDialogVisible()
      }, 15000)
    },
    enterVisible() {
      clearTimeout(this.timer)
      this.isHandleFlag = true
    },
    closeListDialogVisible() {
      this.listDialogVisible = false
      this.listData = []
    },
    //点击"批量检测"
    async batchCreateTask() {
      this.listData = []
      if (this.multipleSelection.length == 0) {
        this.sendMessage('至少选择一个数据', 'error')
        return
      }
      this.listDialogVisible = true
      let self = this
      var item, response, typeList, typeLogContent
      for (var i = 0; i < this.multipleSelection.length; i++) {
        item = this.multipleSelection[i]
        console.log('正在处理数据[' + item.tableNameZh + ']')
        console.log('正在检查数据[' + item.tableNameZh + ']是否满足创建条件')
        self.listData.push({
          txt: '正在处理数据[' + item.tableNameZh + ']',
        })
        self.listData.push({
          txt: '正在检查数据[' + item.tableNameZh + ']是否满足创建条件',
        })
        response = await this.checkTableIds(item)

        self.listData.push({
          txt:
            '检测到数据[' +
            item.tableNameZh +
            ']可以创建[' +
            response.data +
            ']任务',
        })

        if (response.data) {
          if (
            response.data.indexOf('ODPS') != -1 ||
            response.data.indexOf('HIVE') != -1
          ) {
            var offlineType
            if (response.data.indexOf('ODPS') != -1) {
              console.log('正在为[' + item.tableNameZh + ']创建离线(ODPS)任务')
              self.listData.push({
                txt: '正在为[' + item.tableNameZh + ']创建离线(ODPS)任务',
              })
              offlineType = 'ODPS'
            } else {
              console.log('正在为[' + item.tableNameZh + ']创建离线(HIVE)任务')
              self.listData.push({
                txt: '正在为[' + item.tableNameZh + ']创建离线(HIVE)任务',
              })
              offlineType = 'HIVE'
            }
            response = await this.createOffline(item, offlineType)
            console.log(response.message)
            self.listData.push({
              txt: response.message,
            })
            continue
          }
          if (response.data.indexOf('FTP') != -1) {
            console.log('正在为[' + item.tableNameZh + ']创建实时任务')
            self.listData.push({
              txt: '正在为[' + item.tableNameZh + ']创建实时任务',
            })
            response = await this.createOnline(item, 'FTP')
            console.log(response.message)
            self.listData.push({
              txt: response.message,
            })
          }
        }
        this.$nextTick(() => {
          let container = this.$el.querySelector('.list-wrap')
          console.log(container)
          container.scrollTop +=
            container.scrollTop +
            (container.scrollHeight / this.multipleSelection.length - 1)
        })
        if (!this.isHandleFlag) {
          if (i == this.multipleSelection.length - 1) {
            this.timer = setTimeout(() => {
              self.closeListDialogVisible()
            }, 15000)
          }
        }
      }
      //从新刷新表
      this.getDataQualityKonwledgeList()
    },
    checkTableIds(item) {
      return new Promise((resolve, reject) => {
        checkTableId({
          tableId: item.tableId,
          dataName: item.tableNameZh,
        })
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    createOffline(item, type) {
      console.log('item:', item)
      console.log('type:', type)
      let param = {
        tableId: item.tableId,
        type: type,
      }
      return new Promise((resolve, reject) => {
        createTask(param)
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    createOnline(item, type) {
      console.log('item:', item)
      console.log('type:', type)
      let param = {
        tableId: item.tableId,
        type: type,
      }
      return new Promise((resolve, reject) => {
        createTask(param)
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    toReportManage(row) {
      //先检测是否有任务了，如果没有，就没有
      if (row.linkTaskNumber == 0) {
        this.sendMessage('此数据还没有任务，请先配置任务', 'error')
        return
      }
      //先检测是否有任务了，先跳离线任务的报告
      this.$router.push({
        name: 'reportManage',
        query: {
          sourceID: row.tableId,
          taskType: 'offline',
          jumpType: 'knowledgeBaseConfig',
        },
      })
    },
    toTaskConfigPage(row) {
      let param = {
        tableId: row.tableId,
        dataName: row.tableNameZh,
      }
      //先检测是否有创建的条件
      checkTableId(param)
        .then((response) => {
          _this.onlineTableLoading = false

          this.$router.push({
            name: 'realTime',
            query: {
              tableId: row.tableId,
              types: response.data,
              jumpType: 'knowledgeBaseConfig',
            },
          })
        })
        .catch(() => {
          _this.onlineTableLoading = false
        })
    },
    /**获取质量知识库列表 */
    getDataQualityKonwledgeList() {
      var _this = this
      console.log('userId:', this.userId)
      console.log('userName', this.userName)
      let param = {
        currentPage: _this.currentPage, //当前页
        pageSize: _this.pageSize, //每页的大小
        searchValue: _this.searchVal, // 搜索
        organizeFilters: _this.organizeFilters, //组织分类过滤
        resourceFilters: _this.resourceFilters, //来源分类过滤
        configUser: _this.configUser, // 配置人员
        sortName: _this.sortTableDict.column
          ? _this.sortTableDict.column
          : 'configTime', //排序字段
        sortOrder: _this.sortTableDict.order
          ? _this.sortTableDict.order
          : 'desc', //正倒序
        userId: this.userId,
        userName: this.userName,
      }
      _this.onlineTableLoading = true
      getDataQualityKonwledgeList(param)
        .then((response) => {
          _this.standardDataList = response.data.list
          _this.totalCount = response.data.total

          _this.onlineTableLoading = false
        })
        .catch((error) => {
          _this.onlineTableLoading = false
        })
    },
    deleteDataQualityKonwledge(ids) {
      let _this = this
      _this.onlineTableLoading = true
      let param = {
        ids: ids,
      }
      deleteDataQualityKonwledge(param)
        .then(() => {
          _this.onlineTableLoading = false
          _this.$message.success('删除成功')
          this.getDataQualityKonwledgeList()
        })
        .catch((error) => {
          _this.onlineTableLoading = false
        })
    },
    // 获取组织分类
    getOrganizeFilters() {
      return new Promise((resolve, reject) => {
        getOrganizeFilters()
          .then((response) => {
            resolve(response)
            let organizeFilterdata = []
            let organizeNames = response.data
            if (organizeNames && organizeNames.length > 0) {
              organizeNames.forEach((element) => {
                let dataMap = {}
                dataMap['text'] = element
                dataMap['value'] = element
                organizeFilterdata.push(dataMap)
              })
            }
            this.filterOrganizeMethods = organizeFilterdata
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取来源分类
    getOriginFilters() {
      return new Promise((resolve, reject) => {
        getOriginFilters()
          .then((response) => {
            resolve(response)
            let originFilterdata = []
            let originNames = response.data
            if (originNames && originNames.length > 0) {
              originNames.forEach((element) => {
                let dataMap = {}
                dataMap['text'] = element
                dataMap['value'] = element
                originFilterdata.push(dataMap)
              })
            }
            this.filterOriginMethods = originFilterdata
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取配置人员
    getConfigUserFilters() {
      return new Promise((resolve, reject) => {
        getConfigUserFilters()
          .then((response) => {
            resolve(response)
            let configUserFilterdata = []
            let configUserNames = response.data
            if (configUserNames && configUserNames.length > 0) {
              configUserNames.forEach((element) => {
                let dataMap = {}
                if (element !== null) {
                  dataMap['text'] = element
                  dataMap['value'] = element
                  configUserFilterdata.push(dataMap)
                }
              })
            }
            this.configUserMethods = configUserFilterdata
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    /** 点击导出按钮 */
    onExport() {
      var ids = this.multipleSelection.map((item) => item.id).join(',')
      window.location.href =
        BaseUrl.exportDataInfoListUrl +
        '?fileType=xls&searchValue=' +
        this.searchVal +
        '&organizeFilters=' +
        this.organizeFilters +
        '&resourceFilters=' +
        this.resourceFilters +
        '&configUser=' +
        this.configUser +
        '&ids=' +
        ids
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
    /** 点击新增按钮 */
    addManagement() {
      let uuid = this.uuid()
      let params = {
        id: uuid,
        operateType: 'add',
      }
      this.$router.push({
        name: 'knowledgeBaseConfig',
        query: params,
      })
    },
    /**/
    beforeDelete() {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      for (var i = 0; i < this.multipleSelection.length; i++) {
        var item = this.multipleSelection[i]
        if (item.linkTaskNumber > 0) {
          this.$message.warning(
            '您选择的数据[' + item.tableNameZh + ']不能删除，因为关联了一个任务'
          )
          return
        }
      }
      this.$confirm('是否删除当前选中的记录?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.deleteManagement()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除',
          })
        })
    },
    /** 点击删除按钮 */
    deleteManagement() {
      //如果有选中不能删除的row，需要进行提醒
      var ids = this.multipleSelection.map((item) => item.id).join(',')
      this.deleteDataQualityKonwledge(ids)
    },
    /** 某一行编辑按钮点击 */
    editOneRowManagement(row) {
      var params = {
        id: row.id,
        operateType: 'update',
      }
      sessionStorage.setItem('dataQualityTestConfig', JSON.stringify(row))
      this.$router.push({
        name: 'knowledgeBaseConfig',
        query: params,
      })
    },
    /** 某一行删除按钮点击*/
    deleteOneRowManagement(row) {
      if (row.linkTaskNumber > 0) {
        this.$message.warning('此记录不能删除，因为关联了一个任务')
        return
      }
      this.$confirm('是否删除当前记录?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.deleteDataQualityKonwledge(row.id)
        })
        .catch(() => {
          // this.$message({
          //   type: "info",
          //   message: "已取消删除"
          // });
        })
    },
    /** 导入后刷新操作 */
    fileUploadSuccess(response) {
      let _this = this
      let list = response.data
      if (list.length == 0) {
      } else {
        require.ensure([], () => {
          const { export_json_to_excel } = require('@/plugins/Export2Excel')
          const tHeader = ['键', '内容']
          const filterVal = ['key', 'valueStr']
          const data = _this.formatJson(filterVal, list)
          //export_json_to_excel(tHeader, data, "导入失败的数据");
        })
      }

      this.getDataQualityKonwledgeList()
    },
    formatJson(filterVal, jsonData) {
      return jsonData.map((v) => filterVal.map((j) => v[j]))
    },

    /** 搜索框联想词汇 */
    dataNameSuggestions(queryString, cb) {
      let params = {
        searchValue: queryString,
      }
      dataNameQualitySuggestions(params)
        .then((response) => {
          cb(response.data)
        })
        .catch(() => {
          cb([])
        })
    },
    /** 搜索方法 */
    search(val) {
      this.searchVal = val
      this.getDataQualityKonwledgeList()
    },
    /** 点击关联任务跳转任务页 */
    goToTaskPage(row) {
      sessionStorage.setItem('dataCommonConfigId', row.id)
      this.$router.push({
        name: 'reportTaskManage',
      })
    },
    /** 点击配置按钮弹出告警设置 */
    openAlarmSettingDialog(row) {
      this.alarmDialogVisible = true
      this.$nextTick(() => {
        this.$bus.$emit('alarmId', row.alarmId)
      })
    },
    /** 过滤 */
    filterAssociatedTask(value, row) {
      return true
    },
    /** 复选框改变后触发 */
    selectionChange(val) {
      this.multipleSelection = val
    },
    /** 改变每页显示个数 */
    handleTableSizeChange(val) {
      this.pageSize = val
      this.getDataQualityKonwledgeList()
    },
    /** 翻页操作 */
    handleTableCurrentChange(val) {
      this.currentPage = val
      this.getDataQualityKonwledgeList()
    },
    //将数据转换成字符串，中间用逗号隔开
    transformArrayToStr(array) {
      let result = ''
      if (array === undefined || array.length === 0) {
        return result
      }
      array.forEach((element) => {
        result += element + ','
      })
      return result.substring(0, result.length - 1)
    },
    sortChangeTable(data) {
      let column = data.prop
      if (column == 'configTimeStr') {
        column = 'configTime'
      }
      let order = data.order
      this.sortTableDict.column = column
      if (order === 'ascending') {
        this.sortTableDict.order = 'asc'
      } else if (order === 'descending') {
        this.sortTableDict.order = 'desc'
      } else {
        this.sortTableDict.column = ''
        this.sortTableDict.order = ''
      }
      this.getDataQualityKonwledgeList()
    },
    standardFilterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      let val = null
      for (const i in filters) {
        row = i
        val = this.transformArrayToStr(filters[i])
      }
      if (val === undefined) {
        val = ''
      }
      if (row === 'organization') {
        this.organizeFilters = val
      } else if (row === 'origin') {
        this.resourceFilters = val
      } else if (row === 'configUser') {
        this.configUser = val
      }
      this.getDataQualityKonwledgeList()
    },
    // 提示信息
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
      })
    },
    childrenVisable(childrenVisable) {
      this.alarmDialogVisible = childrenVisable
    },
  },
  mounted() {
    this.initPageBaseInfo()
    this.getDataQualityKonwledgeList()
    this.getOrganizeFilters()
    this.getOriginFilters()
    this.getConfigUserFilters()
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 80 + 'px'
    },
    tableHeight: function () {
      return window.innerHeight - 260 + 'px'
    },
    dialogHeight: function () {
      return window.innerHeight - 190 + 'px'
    },
  },
  beforeDestroy() {
    this.$bus.$off('alarmId')
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.know-ledge-page-box {
  .cardClass {
    margin: 15px 0px 0 0;
    border: 0;
    padding: 0;
    border-radius: 0;
    .konw-cont-menu {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      .btn-group {
        border-radius: 2px;
        border: 1px solid $mainColor;
      }
    }
    .cont-table {
      .task-table {
        border-bottom: 0;
      }
    }
  }
  .list-wrap {
    background: #fff;
    height: 400px;
    overflow: auto;
    ul {
      padding: 0;
    }

    li {
      list-style: none;
      .list-item {
        font-size: 13px;
        color: #606266;
        display: flex;
        .line {
          width: 2px;
          background: #ccc;
          position: relative;
          left: 14px;
        }
        .title-num {
          width: 26px;
          height: 26px;
          font-size: 12px;
          border: 2px solid $mainColor;
          border-radius: 50%;
          display: inline-block;
          text-align: center;
          line-height: 23px;
          background: #fff;
          position: relative;
          color: $mainColor;
        }
        .item-txt {
          width: 360px;
          line-height: 22px;
          padding: 0 3px 16px 3px;
          font-size: 13px;
          text-overflow: ellipsis;
          // overflow: hidden;
          // white-space: nowrap;
        }
      }
    }
  }
}
.link-class {
  cursor: pointer;
  &:hover {
    color: $mainColor;
  }
}
</style>

<style>
.el-card__body {
  padding: 0;
}
.scroller-content .el-dialog {
  width: 500px;
  min-width: 500px;
}
.scroller-content .el-dialog__body {
  padding: 20px 0 20px 20px;
}
</style>
