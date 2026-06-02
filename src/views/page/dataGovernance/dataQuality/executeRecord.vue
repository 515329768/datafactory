<template>
  <div class="test-record" v-loading="loading">
    <div class="test-record-content">
      <div class="mb-m">
        <el-checkbox v-model="searchType">精确查询</el-checkbox>
        <el-input
          v-model="searchVal"
          placeholder="请输入内容"
          clearable
          size="small"
          style="width: 200px; margin: 0 10px"
        ></el-input>
        <el-select
          v-model="statusVal"
          clearable
          size="small"
          style="width: 180px"
        >
          <el-option label="全部" value=""></el-option>
          <el-option label="成功" value="SUCCESS"></el-option>
          <el-option label="失败" value="FAIL"></el-option>
        </el-select>
        <el-date-picker
          v-model="timeRange"
          type="datetimerange"
          size="small"
          style="width: 340px; margin: 0 10px"
          unlink-panels
          value-format="yyyy-MM-dd HH:mm:ss"
          range-separator="~"
          start-placeholder="检测开始日期"
          end-placeholder="检测结束日期"
        >
        </el-date-picker>
        <el-button plain :icon="ElIconSearch" size="small" @click="searchHandle"
          >搜索</el-button
        >
      </div>
      <el-table
        class="my-table"
        ref="multipleTable"
        border
        :data="tableData"
        tooltip-effect="light"
        height="calc(100% - 84px)"
        style="width: 100%"
      >
        <el-table-column
          prop="taskName"
          show-overflow-tooltip
          label="任务名称"
          align="center"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="dataName"
          show-overflow-tooltip
          label="数据名称"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="beginTimeFormat"
          show-overflow-tooltip
          label="检测开始时间"
          align="center"
          min-width="160px"
        ></el-table-column>
        <el-table-column
          prop="endTimeFormat"
          show-overflow-tooltip
          label="检测结束时间"
          align="center"
          min-width="160px"
        ></el-table-column>
        <el-table-column
          prop="expenseTime"
          show-overflow-tooltip
          label="检测花费时间（秒）"
          align="center"
          min-width="160px"
        ></el-table-column>
        <el-table-column
          prop="detectNum"
          show-overflow-tooltip
          label="检测条数（条）"
          align="center"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          show-overflow-tooltip
          label="检测记录"
          align="center"
          width="100px"
        >
          <template slot-scope="scope">
            <el-icon class="my-icon"><el-icon-view /></el-icon>
          </template>
        </el-table-column>
        <el-table-column
          prop="status"
          show-overflow-tooltip
          label="检测状态"
          align="center"
          width="100px"
        >
          <template slot-scope="scope">
            <img
              v-if="scope.row.status == 'SUCCESS'"
              src="@/assets/image/dataquality/success.png"
              alt=""
            />
            <img v-else src="@/assets/image/dataquality/fail.png" alt="" />
          </template>
        </el-table-column>
        <el-table-column label="查看报告" width="100" align="center">
          <template slot-scope="scope">
            <el-icon class="my-icon"><el-icon-view /></el-icon>
          </template>
        </el-table-column>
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
      >
      </el-pagination>
    </div>
    <!-- 检测记录 -->
    <el-dialog
      title="执行记录详情"
      :visible.sync="detailVisible"
      width="600px"
      :close-on-click-modal="false"
    >
      <div>
        <el-row :gutter="20">
          <el-col>{{ detailInfo.exceptionInfo }}</el-col>
          <el-col>
            检测开始时间：
            <span>{{ detailInfo.beginTimeFormat }}</span>
          </el-col>
          <el-col>
            检测结束时间：
            <span>{{ detailInfo.endTimeFormat }}</span>
          </el-col>
          <el-col>
            检测花费时间（秒）：
            <span>{{ detailInfo.expenseTime }}</span>
          </el-col>
          <el-col>
            检测条数（条）：
            <span>{{ detailInfo.detectNum }}</span>
          </el-col>
        </el-row>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { View as ElIconView, Search as ElIconSearch } from '@element-plus/icons'
import { getExecuteRecord } from '@/api/dataQuality/qualityManage'
import isEqual from 'lodash/isEqual'

export default {
  data() {
    return {
      loading: false,
      searchType: false,
      searchVal: '',
      statusVal: '',
      timeRange: [],
      tableData: [],
      sortTableDict: {
        column: '',
        order: '',
      },
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      detailVisible: false,
      detailInfo: {},
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
      ElIconSearch,
    }
  },
  components: {
    ElIconView,
  },
  name: 'testRecord',
  created() {
    this.getTableData()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      // 先清空之前的数据
      Object.assign(this.$data, this.$options.data.call(this), {
        loadFlag: this.loadFlag,
        queryValue: this.queryValue,
      })
      this.queryValue = Object.assign({}, this.$route.query)
      // 从其他页面跳转进来时，重新加载数据
      this.getTableData()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    searchHandle(val) {
      this.page.currentpage = 1
      this.getTableData()
    },
    getTableData() {
      let params = {
        currentPage: this.page.currentpage,
        pageSize: this.page.pagesize,
        searchType: this.searchType,
        searchVal: this.searchVal,
        status: this.statusVal,
        beginTime:
          this.timeRange && this.timeRange.length ? this.timeRange[0] : '',
        endTime:
          this.timeRange && this.timeRange.length ? this.timeRange[1] : '',
        taskId: this.$route.query.taskId || '',
        sortName: 'update_time',
        sortOrder: this.sortTableDict.order ? this.sortTableDict.order : 'desc',
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        getExecuteRecord(params)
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
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getTableData()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getTableData()
    },
    handleViewRow(row) {
      this.detailVisible = true
      Object.assign(this.detailInfo, row)
    },
    handleReportRow(row) {
      this.$router.push({
        name: 'report',
        query: {
          jumpUrl: 'executeRecord',
          recordId: row.executeRecordId,
          taskType: this.$route.query.taskType,
        },
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.test-record {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  .test-record-content {
    width: 100%;
    height: 100%;
    padding: 15px;
    background-color: #ffffff;
    border-radius: 4px;
  }

  .el-col {
    margin-bottom: 15px;
    line-height: 26px;
    span {
      color: #333333;
    }
  }
}
</style>
