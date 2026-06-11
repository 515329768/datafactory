<template>
  <div class="task">
    <div class="task-content">
      <div class="search-bar mb-m">
        <simple-search
          ref="simpleSearch"
          placehodlerContent="输入任务名关键词"
          @search="searchHandle"
        >
        </simple-search>
        <div>
          <el-dropdown @command="handleAdd">
            <el-button
              plain
              size="small"
              style="margin-right: 10px"
              :disabled="disabledAdd"
            >
              新增
              <el-icon class="el-icon--right"><el-icon-arrow-down /></el-icon>
            </el-button>
            <template #dropdown><el-dropdown-menu>
              <el-dropdown-item command="OFFLINE">存储数据</el-dropdown-item>
              <el-dropdown-item command="ONLINE">过程数据</el-dropdown-item>
            </el-dropdown-menu></template>
          </el-dropdown>
          <el-button
            plain
            size="small"
            @click="beforeDelete"
            :disabled="disabledDel"
            >删除</el-button
          >

          <el-button
            plain
            size="small"
            @click="beforeStart"
            :disabled="disabledAdd && disabledEdit"
            >启动</el-button
          >
          <el-button
            plain
            size="small"
            @click="beforeCheck"
            :disabled="disabledAdd && disabledEdit"
            >立即执行</el-button
          >
          <el-button
            plain
            size="small"
            @click="beforeStop"
            :disabled="disabledAdd && disabledEdit"
            >停止</el-button
          >
          <el-button plain size="small" @click="beforeFocus"
            >重点关注</el-button
          >
          <el-button
            plain
            size="small"
            @click="openExportDialog"
            :disabled="disabledQuery"
            >导出报告</el-button
          >
        </div>
      </div>
      <el-table
        class="table-lined"
        ref="multipleTable"
        border
        :data="tableData"
        tooltip-effect="light"
        v-loading="loading"
        @filter-change="filterChange"
        @sort-change="sortChange"
        @selection-change="handleSelectionChange"
        height="calc(100% - 84px)"
        style="width: 100%"
      >
        <el-table-column fixed type="selection" width="40"></el-table-column>
        <el-table-column
          prop="taskName"
          show-overflow-tooltip
          label="任务名称"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="dataName"
          show-overflow-tooltip
          label="数据名称"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="status"
          label="任务状态"
          column-key="status"
          :formatter="statusFormatter"
          :filters="statusList"
          :filter-method="filterMethod"
          show-overflow-tooltip
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="taskType"
          label="数据类型"
          column-key="taskType"
          :formatter="
            (row) => {
              return row.taskType == 'OFFLINE' ? '存储数据' : '过程数据'
            }
          "
          :filters="[
            { text: '存储数据', value: 'OFFLINE' },
            { text: '过程数据', value: 'ONLINE' },
          ]"
          :filter-method="filterMethod"
          show-overflow-tooltip
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="focusOn"
          label="重点关注标识"
          column-key="focusOn"
          :formatter="
            (row) => {
              return row.focusOn ? '是' : '否'
            }
          "
          :filters="[
            { text: '是', value: '1' },
            { text: '否', value: '0' },
          ]"
          :filter-method="filterMethod"
          align="center"
          show-overflow-tooltip
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="updateTimeFormat"
          sortable
          show-overflow-tooltip
          label="最新修改时间"
          width="180px"
        ></el-table-column>

        <el-table-column
          prop="lastReportTimeFormat"
          sortable
          show-overflow-tooltip
          label="最新报告时间"
          width="180px"
        ></el-table-column>

        <el-table-column
          prop="reportResult"
          column-key="reportResult"
          label="最新报告结果"
          :formatter="
            (row) => {
              return row.reportResult == 'pass'
                ? '合格'
                : row.reportResult == null
                ? ''
                : '不合格'
            }
          "
          :filters="[
            { text: '合格', value: 'pass' },
            { text: '不合格', value: 'miss' },
          ]"
          :filter-method="filterMethod"
          align="center"
          show-overflow-tooltip
          min-width="120px"
        >
          <template #default="scope">
            <span v-if="scope.row.reportScore"
              >{{ objMap[scope.row.reportResult] }} ({{
                scope.row.reportScore
              }})</span
            >

            <span v-else>{{ objMap[scope.row.reportResult] }}</span>
          </template>
        </el-table-column>

        <el-table-column
          prop="tag"
          show-overflow-tooltip
          label="报告链接"
          align="center"
          width="100px"
        >
          <template #default="scope">
            <i
              :class="[
                'el-icon-view',
                {
                  'icon-op': !disabledQuery,
                  'cursor-not-allow': disabledQuery,
                },
              ]"
              title="查看"
              @click="handleView(scope.row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="130" align="center">
          <template #default="scope">
            <i
              :class="[
                'el-icon-edit-outline',
                { 'icon-op': !disabledEdit, 'cursor-not-allow': disabledEdit },
              ]"
              title="编辑"
              @click="handleEdit(scope.row)"
            />
            <i
              :class="[
                'el-icon-delete',
                { 'icon-op': !disabledDel, 'cursor-not-allow': disabledDel },
              ]"
              title="删除"
              @click="handleDeleteRow(scope.row)"
            />
            <el-icon class="icon-op"><el-icon-tickets /></el-icon>
          </template>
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
        style="text-align: right; margin-top: 10px"
        :current-page="page.currentpage"
        :page-size="page.pagesize"
        :page-sizes="page.sizes"
        :total="page.total"
        layout="total, sizes, prev, pager, next, jumper"
      ></el-pagination>

      <!-- 新增、编辑弹框 -->
      <el-dialog
        title="报告导出"
        v-model="dialogVisible"
        width="500px"
        @close="closeDialog()"
        :close-on-click-modal="false"
      >
        <div>
          <el-checkbox-group v-model="exportCon">
            <el-checkbox label="report">报告</el-checkbox>
            <el-checkbox label="dirtyData">错误数据</el-checkbox>
          </el-checkbox-group>
        </div>
        <template #footer><span class="dialog-footer">
          <el-button @click="closeDialog()">取 消</el-button>
          <el-button type="primary" @click="exportReport()">确 定</el-button>
        </span></template>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  ArrowDown as ElIconArrowDown,
  Tickets as ElIconTickets,
} from '@element-plus/icons'
import uuidv1 from 'uuid/v1'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import BaseUrl from '@/utils/baseUrl'
import {
  taskGetList,
  taskDelete,
  taskStopTask,
  taskStartTask,
  taskStartTaskImmediate,
  taskFocusOn,
} from '@/api/dataQuality/qualityManage'
import isEqual from 'lodash/isEqual'

export default {
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
    ElIconArrowDown,
    ElIconTickets,
  },
  name: 'knowledgeBase',
  data() {
    return {
      loading: false,
      currentInputVal: '',
      tableData: [],
      dialogVisible: false,
      exportCon: ['report'],
      multipleSelection: [], // 选中的数据
      sortTableDict: {
        column: '',
        order: '',
      },
      statusList: [
        {
          text: '停止',
          value: 'STOP',
        },
        {
          text: '启动',
          value: 'START',
        },
        {
          text: '执行失败',
          value: 'FAIL',
        },
        {
          text: '执行中',
          value: 'EXECUTING',
        },
        {
          text: '执行成功',
          value: 'SUCCESS',
        },
      ],
      statusFilters: '',
      dataTypeFilters: '',
      focusOnFilters: '',
      reportResultFilters: '',
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },

      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
      objMap: {
        miss: '不合格',
        pass: '合格',
        normal: '一般',
        excellent: '良好',
      },
    }
  },
  computed: {
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据质量核检任务'] || []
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
  mounted() {
    const val = this.$route.query.tableNameEn || ''
    this.currentInputVal = val
    this.$refs.simpleSearch.setInputVal(val)

    this.getTableData()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.$route.query && this.$route.query.tableNameEn) {
      console.log(this.$route.query, 'this.$route.query===this.$route.query')
      const val = this.$route.query.tableNameEn
      // this.$route.query.tableNameEn = null;  // 后续看要不要加
      this.currentInputVal = val
      this.$refs.simpleSearch.setInputVal(val)
    } else {
      this.currentInputVal = ''
      this.$refs.simpleSearch.clearInputVal()
    }

    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.clearSearchHandle()
      this.page.currentpage = 1
      this.page.pagesize = 20
      this.getTableData()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    getImageUrl,
    searchHandle(val) {
      this.currentInputVal = val
      this.page.currentpage = 1
      this.getTableData()
    },
    clearSearchHandle() {
      this.currentInputVal = ''
      this.$refs.simpleSearch.clearInputVal()
    },
    // 获取质量核检表格数据
    getTableData() {
      this.loading = true
      let params = {
        currentPage: this.page.currentpage,
        pageSize: this.page.pagesize,
        searchVal: this.currentInputVal,
        sortName: this.sortTableDict.column,
        sortOrder: this.sortTableDict.order ? this.sortTableDict.order : 'desc',
        statusFilters: this.statusFilters,
        dataTypeFilters: this.dataTypeFilters,
        focusOnFilters: this.focusOnFilters,
        reportResultFilters: this.reportResultFilters,
        ids: '',
      }
      if (
        this.$route.query.jumpType &&
        this.$route.query.jumpType == 'tableResource'
      ) {
        params.tableNameEn = this.$route.query.tableNameEn
      }
      return new Promise((resolve, reject) => {
        taskGetList(params)
          .then((response) => {
            this.tableData = [...response.data.list]
            this.page.total = response.data.total

            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },

    statusFormatter(row) {
      let name = ''
      this.statusList.forEach((item) => {
        if (row.status == item.value) {
          name = item.text
        }
      })
      return name
    },
    // 排序
    sortChange(data) {
      // last_Report_Time
      this.sortTableDict.column =
        data.prop === 'lastReportTimeFormat' ? 'lastReportTime' : 'update_time'

      this.sortTableDict.order = data.order === 'ascending' ? 'asc' : 'desc'
      // 重新获取列表
      this.getTableData()
    },
    // 过滤
    filterChange(filters) {
      if (Array.isArray(filters.status)) {
        this.statusFilters = filters.status.join(',')
      }
      if (Array.isArray(filters.taskType)) {
        this.dataTypeFilters = filters.taskType.join(',')
      }
      if (Array.isArray(filters.focusOn)) {
        this.focusOnFilters = filters.focusOn.join(',')
      }
      if (Array.isArray(filters.reportResult)) {
        this.reportResultFilters = filters.reportResult.join(',')
      }
      this.getTableData()
    },
    filterMethod(value, row) {
      return true
    },
    // 多选
    handleSelectionChange(val) {
      this.multipleSelection = val
      console.log('select-group-change', val)
    },
    // 分页
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getTableData()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getTableData()
    },
    // 刷新
    handleRefresh() {
      this.getTableData()
    },
    // 导出
    openExportDialog() {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      //弹出一个框，选择是错误数据导出还是报告导出
      this.dialogVisible = true
      this.exportCon = ['report']
    },
    closeDialog() {
      this.dialogVisible = false
    },
    exportReport() {
      if (this.exportCon.indexOf('report') != -1) {
        this.multipleSelection.forEach((item) => {
          try {
            var elemIF = document.createElement('iframe')
            elemIF.src = BaseUrl.taskExportReport + '?taskId=' + item.taskId
            elemIF.style.display = 'none'
            document.body.appendChild(elemIF)
          } catch (e) {}
        })
      }
      if (this.exportCon.indexOf('dirtyData') != -1) {
        this.multipleSelection.forEach((item) => {
          try {
            var elemIF = document.createElement('iframe')
            elemIF.src = BaseUrl.taskExportDirtyData + '?taskId=' + item.taskId
            elemIF.style.display = 'none'
            document.body.appendChild(elemIF)
          } catch (e) {}
        })
      }
    },
    // 删除
    beforeDelete() {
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
    },
    handleDeleteAll() {
      this.loading = true
      let ids = this.multipleSelection.map((item) => item.taskId).join(',')
      let formData = new FormData()
      formData.append('ids', ids)
      return new Promise((resolve, reject) => {
        taskDelete(formData)
          .then((response) => {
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
    beforeStart(row) {
      if (this.disabledAdd && this.disabledEdit) {
        return
      }
      let index = this.multipleSelection.findIndex(
        (item) => item.taskId === row.taskId
      )
      if (row && !('button' in row) && index === -1) {
        this.$refs.multipleTable.toggleRowSelection(row)
      }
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
        .catch(() => {
          if (row && !('button' in row)) {
            this.$refs.multipleTable.toggleRowSelection(row)
          }
        })
    },
    // 启动
    startTask() {
      this.loading = true
      let ids = this.multipleSelection.map((item) => item.taskId).join(',')
      let formData = new FormData()
      formData.append('ids', ids)
      return new Promise((resolve, reject) => {
        taskStartTask(formData)
          .then((response) => {
            this.loading = false
            this.$message.success('启动成功')
            this.getTableData()
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    beforeCheck(row) {
      if (this.disabledAdd && this.disabledEdit) {
        return
      }
      let index = this.multipleSelection.findIndex(
        (item) => item.taskId === row.taskId
      )
      if (row && !('button' in row) && index === -1) {
        this.$refs.multipleTable.toggleRowSelection(row)
      }
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.$confirm('是否立即检测当前选中的任务?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.checkTask()
        })
        .catch(() => {
          if (row && !('button' in row)) {
            this.$refs.multipleTable.toggleRowSelection(row)
          }
        })
    },
    checkTask() {
      this.loading = true
      let ids = this.multipleSelection.map((item) => item.taskId).join(',')
      let formData = new FormData()
      formData.append('ids', ids)
      return new Promise((resolve, reject) => {
        taskStartTaskImmediate(formData)
          .then((response) => {
            this.loading = false
            this.$message.success('检测成功')
            this.getTableData()
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    beforeStop(row) {
      if (this.disabledAdd && this.disabledEdit) {
        return
      }
      let index = this.multipleSelection.findIndex(
        (item) => item.taskId === row.taskId
      )
      if (row && !('button' in row) && index === -1) {
        this.$refs.multipleTable.toggleRowSelection(row)
      }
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
        .catch(() => {
          if (row && !('button' in row)) {
            this.$refs.multipleTable.toggleRowSelection(row)
          }
        })
    },
    // 停止
    stopTask() {
      this.loading = true
      let ids = this.multipleSelection.map((item) => item.taskId).join(',')
      let formData = new FormData()
      formData.append('ids', ids)
      return new Promise((resolve, reject) => {
        taskStopTask(formData)
          .then((response) => {
            this.loading = false
            this.$message.success('停止成功')
            this.getTableData()
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    beforeFocus() {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.$confirm('是否重点关注当前选中的任务?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.focusTask()
        })
        .catch(() => {})
    },
    // 重点关注
    focusTask() {
      this.loading = true
      let ids = this.multipleSelection.map((item) => item.taskId).join(',')
      let formData = new FormData()
      formData.append('ids', ids)
      return new Promise((resolve, reject) => {
        taskFocusOn(formData)
          .then((response) => {
            this.loading = false
            this.$message.success('重点关注成功')
            this.getTableData()
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 新增
    handleAdd(val) {
      this.$router.push({
        name: 'taskConfig',
        query: {
          taskId: '',
          taskType: val,
        },
      })
    },
    // 编辑
    handleEdit(row) {
      if (this.disabledEdit) {
        return
      }
      this.$router.push({
        name: 'taskConfig',
        query: {
          taskId: row.taskId,
          taskType: row.taskType,
        },
      })
    },
    // 记录
    handleViewRow(row) {
      if (this.disabledQuery) {
        return
      }
      this.$router.push({
        name: 'executeRecord',
        query: {
          taskId: row.taskId,
          taskType: row.taskType,
          id: uuidv1(),
        },
      })
    },
    // 报告链接
    handleView(row) {
      if (this.disabledQuery) {
        return
      }
      this.$router.push({
        name: 'report',
        query: {
          jumpUrl: 'task',
          taskId: row.taskId,
          taskType: row.taskType,
        },
      })
    },
    // 单行删除
    handleDeleteRow(row) {
      if (this.disabledDel) {
        return
      }
      this.$confirm('是否确定删除这条内容?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.loading = true
          let formData = new FormData()
          formData.append('ids', row.taskId)
          return new Promise((resolve, reject) => {
            taskDelete(formData)
              .then((response) => {
                this.loading = false
                this.$message({
                  message: '删除成功',
                  type: 'success',
                })
                this.getTableData()

                resolve(response)
              })
              .catch((error) => {
                this.loading = false
                reject(error)
              })
          })
        })
        .catch(() => {})
    },
  },
}
</script>

<style lang="scss">
@import 'src/styles/index';

.runPic-task {
  background: url(../../../../assets/image/dataquality/开始.png) no-repeat
    center;
  background-size: 100%;
  &:hover {
    background-size: 100% !important;
    background: url(../../../../assets/image/dataquality/开始1.png) no-repeat
      center;
  }
}
.stopPic-task {
  background: url(../../../../assets/image/dataquality/停止.png) no-repeat
    center;
  background-size: 100%;
  &:hover {
    background-size: 100% !important;
    background: url(../../../../assets/image/dataquality/停止1.png) no-repeat
      center;
  }
}
.executePic-task {
  background: url(../../../../assets/image/dataquality/立即执行.png) no-repeat
    center;
  &:hover {
    background: url(../../../../assets/image/dataquality/立即执行1.png)
      no-repeat center;
  }
}
</style>

<style lang="scss" scoped>
.task {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  .task-content {
    width: 100%;
    height: 100%;
    padding: 15px;
    background-color: #ffffff;
    border-radius: 4px;
  }
  .search-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
.el-table {
  .cell {
    img {
      vertical-align: middle;
      cursor: pointer;
      & + img {
        margin-left: 10px;
      }
    }
  }
}
.my-pointer {
  color: #00c2de;
  cursor: pointer;
}
:deep(.el-button.el-button--default.el-button--small.is-plain){
  width: 80px;
}

.my-operate {
  width: 14px;
  height: 14px;
}

.my-operate + .my-operate {
  margin-left: 8px;
}
</style>
