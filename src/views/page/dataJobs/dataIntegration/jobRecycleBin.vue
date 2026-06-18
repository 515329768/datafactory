<template>
  <div class="content-container job-recycle-bin">
    <div class="hand-box mb-m">
      <div class="search-groups">
        <el-date-picker
          v-model="timeRange"
          type="datetimerange"
          size="small"
          style="width: 340px"
          unlink-panels
          value-format="yyyy-MM-dd HH:mm:ss"
          range-separator="~"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        >
        </el-date-picker>
        <el-input
          v-model="tableNameInput"
          placeholder="模糊检索(作业名称)"
          size="small"
          clearable
          style="width: 165px"
        ></el-input>
        <el-button type="primary" :icon="ElIconSearch" size="small" @click="search">
          搜索
        </el-button>
      </div>
      <div class="btn-groups">
        <el-button size="small" plain @click="restoreAll">还原</el-button>
        <el-button size="small" plain @click="DeleteAll">清除</el-button>
        <el-button size="small" plain @click="getClean">自动清除设置</el-button>
      </div>
    </div>
    <div class="list-table">
      <el-table
        class="table-lined"
        ref="multipleTable"
        border
        :data="jobList"
        row-key="jobId"
        tooltip-effect="light"
        height="calc(100% - 104px)"
        v-loading="loading"
        style="width: 100%"
        @filter-change="filterChange"
        @selection-change="handleSelectionChange"
      >
      <el-table-column fixed type="selection" width="40"></el-table-column>
      <el-table-column
        type="index"
        align="center"
        label="序号"
        width="50"
      ></el-table-column>
      <el-table-column
        prop="jobName"
        label="作业名称"
        show-overflow-tooltip
        min-width="140px"
      ></el-table-column>
      <el-table-column
        prop="taskType"
        column-key="taskType"
        :filters="rootPathFilter"
        :filter-method="filterMethod"
        label="作业类别"
        min-width="140"
      ></el-table-column>
      <el-table-column
        prop="dispatchInfoVO.dispatchName"
        column-key="dispatchName"
        :filters="dispatchTypeFilter"
        :filter-method="filterMethod"
        label="调度类型"
        min-width="100"
      ></el-table-column>
      <el-table-column label="调度|成功|失败" min-width="125">
        <template #default="scope"
          >{{ scope.row.dispatchInfoVO.dispatchCount }} |
          {{ scope.row.dispatchInfoVO.successCount }} |
          {{ scope.row.dispatchInfoVO.failCount }}</template
        >
      </el-table-column>
      <el-table-column
        prop="createTime"
        label="创建时间"
        width="160"
      ></el-table-column>
      <el-table-column
        prop="lastTime"
        label="最近调度时间"
        width="160"
      ></el-table-column>
      <el-table-column
        prop="deleteTime"
        label="删除时间"
        sortable
        width="160"
      ></el-table-column>
      <el-table-column label="操作" align="center" width="120" fixed="right">
        <template #default="scope">
          <el-icon class="icon-op"><el-icon-refresh-right /></el-icon>
          <el-icon class="icon-op"><el-icon-delete /></el-icon>
        </template>
      </el-table-column>
      <template #empty>
        <el-empty
          :image-size="300"
          :image="getImageUrl('@/assets/image/nodata.png')"
        ></el-empty>
      </template>
      </el-table>
    </div>
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      style="text-align: right; margin-top: 10px"
      :current-page="page.currentpage"
      :page-size="page.pagesize"
      :page-sizes="page.sizes"
      :total="page.total"
      layout="total, sizes, prev, pager, next, jumper"
    >
    </el-pagination>
    <el-dialog
      title="自动清除设置"
      v-model="cleanSetVisible"
      width="500px"
      :close-on-click-modal="false"
    >
      <div style="padding-left: 80px">
        <div>
          自动清除开关：
          <el-switch v-model="turn"></el-switch>
        </div>
        <div style="margin: 10px 0">
          每天定时清除回收站中符合以下条件的任务：
        </div>
        <div>
          任务的删除时间超过
          <el-input-number
            v-model="days"
            size="small"
            controls-position="right"
            :min="1"
          ></el-input-number>
          天
        </div>
      </div>
      <template #footer><span class="dialog-footer">
        <el-button @click="cleanSetVisible = false">取 消</el-button>
        <el-button type="primary" @click="saveClean">提 交</el-button>
      </span></template>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  RefreshRight as ElIconRefreshRight,
  Delete as ElIconDelete,
  Search as ElIconSearch,
} from '@element-plus/icons'
import {
  recycleList,
  recycleRestore,
  recycleDelete,
  recycleGetClean,
  recycleSaveClean,
  getjobTreeData,
} from '@/api/dataIntegration/jobCanvas' // 引入api接口
export default {
  data() {
    return {
      loading: false,
      timeRange: [],
      tableNameInput: '',
      multipleSelection: [],
      jobList: [],
      dispatchType: [],
      rootPathName: [],
      dispatchTypeFilter: [],
      rootPathFilter: [],
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      cleanSetVisible: false,
      turn: false,
      days: '',
      // 首次打开页面
      loadFlag: true,
      ElIconSearch,
    }
  },
  components: {
    ElIconRefreshRight,
    ElIconDelete,
  },
  name: 'jobRecycleBin',
  created() {
    this.getRecycleList()
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag) {
      this.getRecycleList()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    getImageUrl,
    search() {
      this.page.currentpage = 1
      this.getRecycleList()
    },
    getRecycleList() {
      let params = {
        pageNum: this.page.currentpage,
        pageSize: this.page.pagesize,
        startDate: (this.timeRange && this.timeRange[0]) || '',
        endDate: (this.timeRange && this.timeRange[1]) || '',
        tableName: this.tableNameInput,
        dispatchType: this.dispatchType.join(','),
        rootPathName: this.rootPathName.join(','),
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        recycleList(params)
          .then((response) => {
            this.loading = false
            resolve(response)
            if (response.data) {
              this.jobList = response.data.list || []
              this.page.total = response.data.total
              let filterGroup = response.data.filterGroup || []
              filterGroup.forEach((item) => {
                this[item.filterName] = item.filterList
              })
            }
          })
          .catch((error) => {
            this.loading = false
            this.page.total = 0
            reject('任务列表查询接口报错' + error)
          })
      })
    },
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      if (row === 'dispatchName') {
        this.dispatchType = filters.dispatchName
      } else if (row == 'taskType') {
        this.rootPathName = filters.taskType
      }
      this.page.currentpage = 1
      this.getRecycleList()
    },
    filterMethod(value, row) {
      return true
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getRecycleList()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getRecycleList()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val.map((row) => {
        return row.jobId
      })
    },
    beforeFunc(arr) {
      if (arr.length === 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return false
      } else {
        return true
      }
    },
    restoreAll() {
      if (!this.beforeFunc(this.multipleSelection)) return
      this.$confirm('是否还原当前选中的记录?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.recycleRestore(this.multipleSelection)
        })
        .catch(() => {})
    },
    restoreRow(id) {
      this.$confirm('是否确定还原这条内容?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.recycleRestore([id])
        })
        .catch(() => {})
    },
    recycleRestore(jobList) {
      let params = {
        jobList: jobList,
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        recycleRestore(params)
          .then((response) => {
            this.loading = false
            resolve(response)
            this.getRecycleList()
          })
          .catch((error) => {
            this.loading = false
          })
      })
    },
    DeleteAll() {
      if (!this.beforeFunc(this.multipleSelection)) return
      this.$confirm('是否清除当前选中的记录?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.recycleDelete(this.multipleSelection)
        })
        .catch(() => {})
    },
    deleteRow(id) {
      this.$confirm('是否确定删除这条内容?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.recycleDelete([id])
        })
        .catch(() => {})
    },
    recycleDelete(jobList) {
      let params = {
        jobList: jobList,
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        recycleDelete(params)
          .then((response) => {
            this.loading = false
            resolve(response)
            this.getRecycleList()
          })
          .catch((error) => {
            this.loading = false
          })
      })
    },
    getClean() {
      this.cleanSetVisible = true
      return new Promise((resolve, reject) => {
        recycleGetClean()
          .then((response) => {
            resolve(response)
            this.turn = response.data.turn
            this.days = response.data.days
          })
          .catch((error) => {
            this.loading = false
          })
      })
    },
    saveClean() {
      let params = {
        turn: this.turn,
        days: this.days,
      }
      return new Promise((resolve, reject) => {
        recycleSaveClean(params)
          .then((response) => {
            resolve(response)
            this.cleanSetVisible = false
          })
          .catch((error) => {})
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.job-recycle-bin {
  background-color: #fff;
  :deep(.el-dialog__body) {
    padding: 0;
  }
}
.icon-op {
  padding: 4px;
  cursor: pointer;
  &:hover {
    color: #00c2de;
  }
  & + .el-icon {
    margin-left: 5px;
  }
}
</style>
