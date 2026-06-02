<template>
  <div class="instance-manage">
    <div class="instance-manage-content">
      <div class="search-bar mb-m">
        <el-date-picker
          v-model="timeValue"
          type="daterange"
          size="small"
          range-separator="-"
          value-format="yyyy-MM-dd"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          style="width: 320px"
        ></el-date-picker>
        <el-input
          v-model="searchName"
          placeholder="请输入任务名称关键字"
          size="small"
          style="width: 240px; margin-left: 10px"
        ></el-input>

        <el-select
          v-model="isExact"
          size="small"
          placeholder="请选择"
          style="width: 200px; margin: 0 10px"
        >
          <el-option
            v-for="item in isExactOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>

        <el-select
          v-model="queryEmpty"
          size="small"
          placeholder="请选择"
          style="width: 200px; margin: 0 10px"
        >
          <el-option
            v-for="item in queryEmptyList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>

        <el-button
          plain
          :icon="ElIconSearch"
          size="small"
          :disabled="disabledQuery"
          @click="searchHandle"
          >搜索</el-button
        >
      </div>
      <el-table
        class="my-table"
        ref="multipleTable"
        border
        :data="tableData"
        @sort-change="sortChange"
        @filter-change="filterChange"
        :span-method="objectSpanMethod"
        tooltip-effect="light"
        v-loading="loading"
        height="calc(100% - 84px)"
        style="width: 100%"
      >
        <el-table-column align="center" label="数据读取" min-width="1560px">
          <el-table-column
            fixed
            prop="jobName"
            show-overflow-tooltip
            label="任务名称"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            fixed
            prop="batchId"
            show-overflow-tooltip
            label="实例ID"
            min-width="160px"
          ></el-table-column>

          <el-table-column
            prop="status"
            column-key="status"
            :filters="taskStateFilterList"
            :filter-method="filterMethod"
            show-overflow-tooltip
            label="执行结果"
            width="130px"
          >
            <template slot-scope="scope">
              <div class="fieldRow">
                <div
                  :class="
                    scope.row.status && scope.row.status.indexOf('排队') != -1
                      ? ''
                      : 'fieldSpan'
                  "
                >
                  <span
                    v-if="scope.row.status === '成功'"
                    class="dot dot1"
                  ></span>
                  <span
                    v-if="scope.row.status === '失败'"
                    class="dot dot2"
                  ></span>
                  <span
                    v-if="scope.row.status === '执行中'"
                    class="dot dot3"
                  ></span>
                  <span
                    v-if="
                      scope.row.status && scope.row.status.indexOf('排队') != -1
                    "
                    class="dot dot4"
                  ></span>
                  <span>{{ scope.row.status }}</span>
                  <span
                    v-if="
                      scope.row.status && scope.row.status.indexOf('排队') != -1
                    "
                    >({{ scope.row.waitOrder }})</span
                  >
                </div>
                <el-icon><el-icon-view /></el-icon>
              </div>
            </template>
          </el-table-column>

          <el-table-column
            prop="nodeInstanceId"
            show-overflow-tooltip
            label="执行节点"
            min-width="160px"
          ></el-table-column>
          <el-table-column
            prop="startTime"
            show-overflow-tooltip
            label="开始时间"
            sortable
            min-width="160px"
          ></el-table-column>
          <el-table-column
            prop="endTime"
            show-overflow-tooltip
            label="结束时间"
            min-width="160px"
          ></el-table-column>
          <el-table-column
            prop="intervalTime"
            show-overflow-tooltip
            label="耗时(秒)"
            min-width="120px"
            align="right"
          ></el-table-column>
          <el-table-column
            prop="incInfo"
            show-overflow-tooltip
            label="增量值范围"
            min-width="260px"
          ></el-table-column>
          <el-table-column
            prop="countSplit"
            show-overflow-tooltip
            label="分片总数"
            min-width="120px"
            align="right"
          >
            <template slot-scope="scope">
              <el-link
                type="primary"
                :underline="false"
                @click="handleSplitTask(scope.row)"
                >{{ scope.row.countSplit }}</el-link
              >
            </template>
          </el-table-column>
          <el-table-column
            prop="countSucceedSplit"
            show-overflow-tooltip
            label="成功分片"
            min-width="120px"
            align="right"
          ></el-table-column>
          <el-table-column
            prop="totalReadRecords"
            show-overflow-tooltip
            label="读总数(条)"
            sortable
            min-width="120px"
            align="right"
          ></el-table-column>
        </el-table-column>
        <el-table-column align="center" label="数据输出">
          <el-table-column
            prop="writeId"
            show-overflow-tooltip
            label="输出目标"
            min-width="120px"
          ></el-table-column>

          <el-table-column
            prop="writeReceivedRecords"
            show-overflow-tooltip
            label="写总数(条)"
            min-width="120px"
            align="right"
          ></el-table-column>
          <el-table-column
            prop="writeFailedRecords"
            show-overflow-tooltip
            label="错误数(条)"
            min-width="120px"
            align="right"
          ></el-table-column>
          <el-table-column label="操作" width="120" align="center">
            <template slot-scope="scope">
              <i
                :class="[
                  'el-icon-document my-icon',
                  { 'cursor-not-allow': disabledQuery },
                ]"
                title="详情"
                @click="handleDetail(scope.row, 'batch')"
              ></i>
              <i
                v-if="!scope.row.runLoading"
                :class="[
                  'el-icon-refresh-left my-icon',
                  { 'cursor-not-allow': disabledAdd },
                ]"
                title="重跑"
                @click="handleRun(scope.row)"
              ></i>
              <el-icon class="my-icon"><el-icon-loading /></el-icon>
              <i
                :class="['el-icon-document-copy my-icon']"
                title="复制"
                @click="handleCopy(scope.row, scope.$index)"
              ></i>
            </template>
          </el-table-column>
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

      <!-- 详情 -->
      <el-dialog
        title="任务执结果详情"
        :visible.sync="detailVisible"
        width="600px"
        :close-on-click-modal="false"
      >
        <div class="detail-content">{{ detailMsg }}</div>
      </el-dialog>

      <!-- 分片总数弹出框 -->
      <el-dialog
        title="分片任务执行情况"
        :visible.sync="taskVisible"
        width="900px"
        :close-on-click-modal="false"
      >
        <el-table
          class="my-table"
          ref="multipleTable"
          border
          :data="splitTableData"
          :span-method="splitObjectSpanMethod"
          height="calc(100vh - 300px)"
          tooltip-effect="light"
          style="width: 100%"
        >
          <el-table-column align="center" label="数据读取">
            <el-table-column
              type="index"
              :index="indexMethod"
              show-overflow-tooltip
              label="序号"
              width="50px"
            ></el-table-column>
            <el-table-column
              prop="nodeInstanceId"
              show-overflow-tooltip
              label="执行节点"
              min-width="120px"
            ></el-table-column>
            <el-table-column
              prop="startTime"
              show-overflow-tooltip
              label="开始时间"
              min-width="160px"
            ></el-table-column>
            <el-table-column
              prop="endTime"
              show-overflow-tooltip
              label="结束时间"
              min-width="160px"
            ></el-table-column>
            <el-table-column
              prop="intervalTime"
              show-overflow-tooltip
              label="耗时(秒)"
              min-width="100px"
              align="right"
            ></el-table-column>
            <el-table-column
              prop="status"
              show-overflow-tooltip
              label="执行结果"
              min-width="100px"
            ></el-table-column>
            <el-table-column
              prop="incInfo"
              show-overflow-tooltip
              label="增量值范围"
              min-width="260px"
            ></el-table-column>
            <el-table-column
              prop="totalReadRecords"
              show-overflow-tooltip
              label="读总数(条)"
              min-width="100px"
              align="right"
            ></el-table-column>
          </el-table-column>
          <el-table-column align="center" label="数据输出">
            <el-table-column
              prop="writeId"
              show-overflow-tooltip
              label="输出目标"
              min-width="120px"
            ></el-table-column>

            <el-table-column
              prop="writeReceivedRecords"
              show-overflow-tooltip
              label="写总数(条)"
              min-width="100px"
              align="right"
            ></el-table-column>
            <el-table-column
              prop="writeFailedRecords"
              show-overflow-tooltip
              label="错误数(条)"
              min-width="100px"
              align="right"
            ></el-table-column>
            <el-table-column label="操作" width="120" align="center">
              <template slot-scope="scope">
                <i
                  :class="[
                    'el-icon-document my-icon',
                    { 'cursor-not-allow': disabledQuery },
                  ]"
                  title="详情"
                  @click="handleDetail(scope.row, 'split')"
                ></i>
                <i
                  v-if="!scope.row.runLoading"
                  :class="[
                    'el-icon-refresh-left my-icon',
                    { 'cursor-not-allow': disabledAdd },
                  ]"
                  title="重跑"
                  @click="handleRun(scope.row)"
                ></i>
                <el-icon class="my-icon"><el-icon-loading /></el-icon>
                <i
                  :class="['el-icon-document-copy my-icon']"
                  title="复制"
                  @click="handleCopy(scope.row, scope.$index)"
                ></i>
              </template>
            </el-table-column>
          </el-table-column>
        </el-table>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import {
  View as ElIconView,
  Loading as ElIconLoading,
  Search as ElIconSearch,
} from '@element-plus/icons'
import {
  queryBatchTaskExecutePage,
  querySplitTaskExecutePage,
  taskRunAgain,
  getBatchInfo,
  getSplitInfo,
  getAllOption,
} from '@/api/dataAccess/dataAccess'
import { formatDate } from '@/utils/index'
import isEqual from 'lodash/isEqual'

export default {
  data() {
    return {
      loading: false,
      timeValue: [
        formatDate(new Date(new Date() - 24 * 3600 * 1 * 1000), 'yyyy-MM-dd'),
        formatDate(new Date(), 'yyyy-MM-dd'),
      ],
      searchName: '',
      queryEmpty: true,
      tableData: [],
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      asc: '',
      desc: '',
      detailVisible: false,
      detailMsg: '',
      taskVisible: false,
      splitTableData: [],
      // 首次打开页面
      loadFlag: false,
      // 页面中携带的参数信息
      queryValue: {},
      //选中的任务状态
      taskStates: [],
      //所有任务状态
      taskStateFilterList: [],
      queryEmptyList: [
        { value: true, label: '全部记录' },
        { value: false, label: '读写有值' },
      ],
      isExactOptions: [
        { value: true, label: '精确' },
        { value: false, label: '模糊' },
      ],
      isExact: true,
      ElIconSearch,
    }
  },
  components: {
    ElIconView,
    ElIconLoading,
  },
  name: 'historicalInstanceManage',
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
  created() {
    this.searchName = this.$route.query.jobName
    this.getTableData()
    this.getAllOption()
    this.queryValue = Object.assign({}, this.$route.query)
  },
  activated() {
    // && !isEqual(this.queryValue, this.$route.query)
    if (this.loadFlag) {
      this.page.currentpage = 1
      this.page.pagesize = 20
      this.getTableData()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    filterMethod(value, row) {
      return true
    },
    getAllOption() {
      return new Promise((resolve, reject) => {
        getAllOption()
          .then((response) => {
            this.taskStateFilterList = response.data.taskState || []

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    searchHandle() {
      this.page.currentpage = 1
      this.getTableData()
    },
    getTableData() {
      this.loading = true
      let params = {
        jobName: this.searchName,
        startTime:
          this.timeValue && this.timeValue.length > 0
            ? this.timeValue[0] + ' 00:00:00'
            : '',

        endTime:
          this.timeValue && this.timeValue.length > 0
            ? this.timeValue[1] + ' 23:59:59'
            : '',
        taskStates: this.taskStates,
        asc: this.asc,
        desc: this.desc,
        queryEmptyBatch: this.queryEmpty,
        pageNum: this.page.currentpage,
        pageSize: this.page.pagesize,
      }
      return new Promise((resolve, reject) => {
        queryBatchTaskExecutePage(params)
          .then((response) => {
            this.loading = false
            this.tableData = response.data.list || []
            this.page.total = response.data.total

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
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

      if (row == 'status') {
        this.taskStates = filters.status
      }
      this.page.currentpage = 1
      this.getTableData()
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getTableData()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getTableData()
    },
    handleSplitTask(row) {
      this.taskVisible = true
      let params = {
        jobId: row.jobId,
        batchId: row.batchId,
      }
      return new Promise((resolve, reject) => {
        querySplitTaskExecutePage(params)
          .then((response) => {
            this.loading = false
            this.splitTableData = response.data.list || []
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 详情
    handleDetail(row, type) {
      if (this.disabledQuery) {
        return
      }
      let params = {},
        API = null
      if (type == 'batch') {
        // 批次执行结果详细信息
        params = {
          batchId: row.batchId,
        }
        API = getBatchInfo
      } else {
        // 分片执行结果详细信息
        params = {
          splitId: row.splitId,
        }
        API = getSplitInfo
      }
      return new Promise((resolve, reject) => {
        API(params)
          .then((response) => {
            this.detailVisible = true
            this.detailMsg = response.data || ''

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    handleCopy(row) {
      const text = row.jobId
      const textarea = document.createElement('textarea')
      textarea.value = text
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      this.$message.success('复制任务ID成功！')
    },

    // 重跑
    handleRun(row) {
      if (this.disabledAdd) {
        return
      }
      const h = this.$createElement
      const text = row.incInfo
        ? h(
            'p',
            {
              class: 'incifo-class',
            },
            [
              h('span', null, `以历史实例的增量值范围`),
              h('br', null, null),
              h('span', null, row.incInfo),
              h('br', null, null),
              h('span', null, `重新执行任务，可能会造成 `),
              h('span', { style: 'color: #df405f' }, '数据重复'),
              h('span', null, '，确认重跑? '),
            ]
          )
        : h(
            'p',
            {
              class: 'incifo-class',
            },
            [
              h(
                'span',
                null,
                `以历史实例的增量值范围，重新执行任务，可能会造成`
              ),
              h('span', { style: 'color: #df405f' }, '数据重复'),
              h('span', null, '，确认重跑? '),
            ]
          )

      this.$confirm(text, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.$set(row, 'runLoading', true)
          // 重新执行任务实例
          this.taskRunAgain(row)
        })
        .catch(() => {})
    },
    taskRunAgain(row) {
      let params = {
        jobId: row.jobId,
        batchId: row.batchId,
        splitId: row.splitId,
      }
      return new Promise((resolve, reject) => {
        taskRunAgain(params)
          .then((response) => {
            this.loading = false
            this.$set(row, 'runLoading', false)

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 行合并
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex <= 10 || columnIndex == 15) {
        let _row = this.filterData()[rowIndex]
        let _col = _row > 0 ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col,
        }
      }
    },
    filterData() {
      let spanOneArr = []
      let cancatOne = 0
      this.tableData.forEach((item, index, arr) => {
        if (index == 0) {
          spanOneArr.push(1)
        } else {
          if (item.batchId === arr[index - 1].batchId) {
            spanOneArr[cancatOne] += 1
            spanOneArr.push(0)
          } else {
            spanOneArr.push(1)
            cancatOne = index
          }
        }
      })
      return spanOneArr
    },
    // 行合并
    splitObjectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex < 8 || columnIndex == 12) {
        let _row = this.splitFilterData()[rowIndex]
        let _col = _row > 0 ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col,
        }
      }
    },
    splitFilterData() {
      let spanOneArr = []
      let cancatOne = 0
      this.splitTableData.forEach((item, index, arr) => {
        if (index == 0) {
          spanOneArr.push(1)
        } else {
          if (item.splitId === arr[index - 1].splitId) {
            spanOneArr[cancatOne] += 1
            spanOneArr.push(0)
          } else {
            spanOneArr.push(1)
            cancatOne = index
          }
        }
      })
      return spanOneArr
    },
    indexMethod(index) {
      let splitArr = this.splitTableData.map((item) => item.splitId)
      let splitIdArr = [...new Set(splitArr)]
      return splitIdArr.indexOf(this.splitTableData[index].splitId) + 1
    },
  },
}
</script>

<style lang="scss" scoped>
.instance-manage {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  .search-bar {
    .el-button {
      margin-left: 10px;
    }
  }
  .instance-manage-content {
    width: 100%;
    height: 100%;
    padding: 15px;
    background-color: #ffffff;
    border-radius: 4px;
  }
}
.detail-content {
  height: calc(100vh - 320px);
  white-space: pre-wrap;
  overflow-y: scroll;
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
  color: #ff5959;
}
.dot3 {
  background-color: #00c2de;
}
.dot4 {
  background-color: #f2ab46;
}
</style>

<style>
.incifo-class {
  max-height: 30vh;
  overflow: auto;
}
</style>
