<template>
  <div class="report-page">
    <div class="report-info">
      <div class="report-box">
        <span class="report-type-title">调度类型：</span>
        <span
          class="report-type-info"
          @click="dispatchTypeSelect(2)"
          :class="disType === 2 ? 'isActive' : ''"
          >{{ `定时周期调度` }}</span
        >
        <span
          class="report-type-info"
          @click="dispatchTypeSelect(3)"
          :class="disType === 3 ? 'isActive' : ''"
          >{{ `间隔周期调度` }}</span
        >
        <span
          class="report-type-info"
          @click="dispatchTypeSelect(1)"
          :class="disType === 1 ? 'isActive' : ''"
          >{{ `实时调度` }}</span
        >
        <span
          class="report-type-info"
          @click="dispatchTypeSelect(0)"
          :class="disType === 0 ? 'isActive' : ''"
          >{{ `一次调度` }}</span
        >
      </div>
      <div class="report-box">
        <span class="report-type-title">运行状态：</span>
        <span
          class="report-type-info"
          @click="statusTypeSelect(4)"
          :class="statusType === 4 ? 'isActive' : ''"
          >{{ `运行成功` }}</span
        >
        <span
          class="report-type-info"
          @click="statusTypeSelect(3)"
          :class="statusType === 3 ? 'isActive' : ''"
          >{{ `运行失败` }}</span
        >
        <span
          class="report-type-info"
          @click="statusTypeSelect(1)"
          :class="statusType === 1 ? 'isActive' : ''"
          >{{ `正在运行` }}</span
        >
        <span
          class="report-type-info"
          @click="statusTypeSelect(0)"
          :class="statusType === 0 ? 'isActive' : ''"
          >{{ `等待运行` }}</span
        >
        <span
          class="report-type-info"
          @click="statusTypeSelect(6)"
          :class="statusType === 6 ? 'isActive' : ''"
          >{{ `未启动` }}</span
        >
        <span
          class="report-type-info"
          @click="statusTypeSelect(2)"
          :class="statusType === 2 ? 'isActive' : ''"
          >{{ `已暂停` }}</span
        >
        <span
          class="report-type-info"
          @click="statusTypeSelect(5)"
          :class="statusType === 5 ? 'isActive' : ''"
          >{{ `已终止` }}</span
        >
      </div>
      <div class="report-box">
        <span class="report-type-title">调度时间：</span>
        <el-date-picker
          v-model="timeRange"
          type="datetimerange"
          size="small"
          style="width: 340px"
          unlink-panels
          format="yyyy-MM-dd"
          value-format="yyyy-MM-dd HH:mm:ss"
          range-separator="~"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        ></el-date-picker>
        <el-button
          @click="selectDate(1)"
          plain
          size="small"
          style="margin-left: 20px"
          >昨天</el-button
        >
        <el-button @click="selectDate(7)" plain size="small">近一周</el-button>
        <el-button @click="resetDate" plain size="small">全部</el-button>
      </div>
      <div class="report-box">
        <span class="report-type-title">运行耗时：</span>
        <span class="report-type-info">
          超过&nbsp;
          <el-input
            v-model="timeInput"
            size="mini"
            style="width: 60px"
            @input="changeInput"
          ></el-input
          >&nbsp;秒
        </span>
        <el-input
          v-model="workNameInput"
          placeholder="模糊检索(根据作业名称)"
          size="small"
          clearable
          @keyup.enter.native="search"
          style="width: 265px; margin-right: 10px"
        ></el-input>
        <el-button type="primary" size="small" @click="search">
          <el-icon><Search /></el-icon>
          搜索
        </el-button>
        <el-button plain size="small" @click="resetSearch">
          <el-icon><Refresh /></el-icon>
          重置
        </el-button>
      </div>
    </div>
    <div class="report-table">
      <el-table
        class="table-lined"
        border
        ref="reportTable"
        :data="jobList"
        tooltip-effect="light"
        v-loading="loading"
        height="100%"
        style="width: 100%"
      >
        <el-table-column
          type="index"
          align="center"
          label="序号"
          width="50"
        ></el-table-column>
        <el-table-column
          prop="jobName"
          show-overflow-tooltip
          label="作业名称"
          min-width="160"
        ></el-table-column>
        <el-table-column
          prop="dispatchName"
          :filters="[
            { text: '一次调度', value: '一次调度' },
            { text: '实时调度', value: '实时调度' },
            { text: '定时周期调度', value: '定时周期调度' },
            { text: '间隔周期调度', value: '间隔周期调度' },
          ]"
          :filter-method="filterDispatchName"
          label="调度类型"
          min-width="120"
        ></el-table-column>
        <el-table-column
          prop="startTime"
          label="调度开始时间"
          min-width="160"
        ></el-table-column>
        <el-table-column
          prop="endTime"
          label="调度结束时间"
          min-width="160"
        ></el-table-column>
        <el-table-column
          prop="costTime"
          sortable
          label="耗时(秒)"
          min-width="140"
          align="right"
        ></el-table-column>
        <el-table-column
          prop="inputNums"
          label="输入记录总数(行)"
          min-width="150"
          align="right"
        ></el-table-column>
        <el-table-column
          prop="outputNums"
          label="输出记录总数(行)"
          min-width="150"
          align="right"
        ></el-table-column>
        <el-table-column
          prop="statusDesc"
          label="运行状态"
          :filters="filtersStatusList"
          :filter-method="filterStatus"
          min-width="120"
        >
          <template #default="scope">
            <span :style="{ color: getColorStatus(scope.row) }">{{
              scope.row.statusDesc
            }}</span>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        class="page-right"
        :current-page="page.currentpage"
        :page-size="page.pagesize"
        :page-sizes="page.sizes"
        :total="page.total"
        layout="total, sizes, prev, pager, next, jumper"
      ></el-pagination>
    </div>
  </div>
</template>

<script>
import { formatDate } from '@/utils/index'
import {
  getDisTypeList,
  getMonitorList,
  getRunningReportList,
} from '@/api/dataIntegration/jobCanvas' // 引入api接口
export default {
  data() {
    return {
      disType: -1,
      statusType: -1,
      disTypeData: {},
      monitorData: {},
      timeRange: [],
      timeInput: '',
      workNameInput: '',
      jobList: [],
      loading: false,
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      filtersStatusList: [
        {
          text: '运行成功',
          value: '运行成功',
        },
        {
          text: '运行失败',
          value: '运行失败',
        },
        {
          text: '正在运行',
          value: '正在运行',
        },
        {
          text: '等待运行',
          value: '等待运行',
        },
        {
          text: '未启动',
          value: '未启动',
        },
        {
          text: '已暂停',
          value: '已暂停',
        },
        {
          text: '已终止',
          value: '已终止',
        },
      ],
    }
  },
  name: 'reportPage',
  created() {
    this.getDisType()
    this.getMonitor()
    this.getRunningReport()
  },
  methods: {
    // 获取调度类型
    getDisType() {
      getDisTypeList().then((res) => {
        this.disTypeData = res.data || {}
      })
    },
    // 获取运行状态
    getMonitor() {
      getMonitorList().then((res) => {
        this.monitorData = res.data || {}
      })
    },
    selectDate(num) {
      this.timeRange = []
      let end = new Date()
      let start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * num)
      this.timeRange.push(formatDate(start, 'yyyy-MM-dd HH:mm:ss'))
      this.timeRange.push(formatDate(end, 'yyyy-MM-dd HH:mm:ss'))
    },
    resetDate() {
      this.timeRange = []
    },
    changeInput() {
      let input = /^[1-9][0-9]*$/
      if (!input.test(this.timeInput)) {
        this.timeInput = ''
      }
    },
    // 获取运行报表数据
    getRunningReport() {
      this.loading = true
      let params = {
        dispatchType: this.disType,
        status: this.statusType,
        startDate: (this.timeRange && this.timeRange[0]) || '',
        endDate: (this.timeRange && this.timeRange[1]) || '',
        jobName: this.workNameInput,
        duration: this.timeInput,
        pageNum: this.page.currentpage,
        pageSize: this.page.pagesize,
      }
      getRunningReportList(params)
        .then((res) => {
          this.jobList = (res.data && res.data.list) || []
          this.page.total = (res.data && res.data.total) || 0

          this.loading = false
        })
        .catch(() => {
          this.loading = false
        })
    },
    dispatchTypeSelect(val) {
      this.disType = val
      console.log('disType', this.disType)
    },
    statusTypeSelect(val) {
      this.statusType = val
    },
    search() {
      this.page.currentpage = 1
      this.getRunningReport()
    },
    resetSearch() {
      this.disType = -1
      this.statusType = -1
      this.timeRange = []
      this.workNameInput = ''
      this.timeInput = ''
      this.page.currentpage = 1
      this.page.pagesize = 20
      this.jobList = []
      this.page.total = 0
      this.$refs.reportTable && this.$refs.reportTable.clearFilter()
      this.getRunningReport()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getRunningReport()
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getRunningReport()
    },
    // 运行状态颜色
    getColorStatus(row) {
      if (row.status == 3) {
        return '#ff5959'
      } else if (row.status == 4) {
        return '#00de7d'
      }
    },
    // 调度类型过滤
    filterDispatchName(value, row) {
      return row.dispatchName === value
    },
    // 运行状态过滤
    filterStatus(value, row) {
      return row.statusDesc === value
    },
  },
}
</script>

<style lang="scss" scoped>
.report-page {
  flex: 1;
  min-height: 0;
  padding: 20px;
  background-color: #ffffff;
  border-radius: 0;
  display: flex;
  flex-direction: column;
  min-height: 0;
  .report-info {
    flex-shrink: 0;
    .report-box {
      margin-bottom: 16px;
      .report-type-title {
        font-size: 16px;
        color: #333333;
        margin-right: 15px;
      }
      .report-type-info {
        font-size: 14px;
        margin-right: 30px;
        color: #666666;
        cursor: pointer;
        &:hover {
          color: #00c2de;
        }
      }
      .isActive {
        color: #00c2de;
      }
    }
  }
  .report-table {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    :deep(.el-table) {
      flex: 1;
      min-height: 0;
    }
    :deep(.page-right) {
      flex-shrink: 0;
      align-self: flex-end;
      margin-top: 12px;
    }
  }
}
</style>
