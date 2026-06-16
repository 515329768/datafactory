<template>
  <div class="alarm-center">
    <div v-loading="loading">
      <el-row :gutter="10">
        <el-col :span="12">
          <div class="alarm-box">
            <div class="header-title">告警模块</div>
            <!-- 柱形图-->
            <df-common-chart
              v-if="alarmModuleChart.length > 0"
              id="model-chart"
              @handleClick="handleClickModel"
              :height="`250`"
              :option="optionModelData"
            ></df-common-chart>
            <el-empty
              v-else
              :image-size="200"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="alarm-box">
            <div class="header-title">告警状态</div>
            <!-- 饼图-->
            <df-common-chart
              v-if="alarmStatusChart.length > 0"
              id="status-chart"
              @handleClick="handleClickStatus"
              :height="`250`"
              :option="optionStatusData"
            ></df-common-chart>
            <el-empty
              v-else
              :image-size="200"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </div>
        </el-col>
      </el-row>
    </div>
    <div class="content-list" v-loading="tableLoad">
      <div class="search-bar">
        <df-search
          ref="simpleSearch"
          placehodlerContent="请输入关键词"
          @search="searchHandle"
          style="float: left"
          :disabled="disabledQuery"
        ></df-search>
        <el-select
          v-model="searchTime"
          @change="changeTime"
          size="small"
          style="float: right"
        >
          <el-option label="最近6小时" value="6"></el-option>
          <el-option label="最近12小时" value="12"></el-option>
          <el-option label="最近1天" value="1"></el-option>
          <el-option label="最近3天" value="3"></el-option>
          <el-option label="最近7天" value="7"></el-option>
        </el-select>
      </div>
      <el-table
        class="table-lined"
        ref="multipleTable"
        border
        :data="tableData"
        @filter-change="filterChange"
        tooltip-effect="light"
        height="calc(100% - 84px)"
        style="width: 100%"
        @sort-change="sortChangeTable"
      >
        <el-table-column
          prop="levelName"
          show-overflow-tooltip
          label="告警状态"
          column-key="levelName"
          :filters="alarmStatusFilterList"
          :filter-method="filterMethod"
          min-width="120px"
        >
          <template #default="scope">
            <span
              :class="
                scope.row.levelName == '一般'
                  ? 'info'
                  : scope.row.levelName == '警告'
                  ? 'warning'
                  : 'error'
              "
              >{{ scope.row.levelName }}</span
            >
          </template>
        </el-table-column>
        <el-table-column
          prop="tableNameCh"
          show-overflow-tooltip
          label="数据名称"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="alarmcontent"
          show-overflow-tooltip
          label="告警内容"
          min-width="240px"
        ></el-table-column>
        <el-table-column
          prop="alarmmodule"
          show-overflow-tooltip
          label="告警模块"
          column-key="alarmmodule"
          :filters="alarmModuleFilterList"
          :filter-method="filterMethod"
          min-width="130px"
        ></el-table-column>
        <el-table-column
          prop="alarmtime"
          sortable
          show-overflow-tooltip
          label="告警时间"
          min-width="160px"
        ></el-table-column>
        <el-table-column label="操作" align="center" width="110px">
          <template #default="scope">
            <el-button
              type="text"
              size="mini"
              @click="jumpTo(scope.row)"
              :disabled="disabledAdd"
              >跟踪</el-button
            >
          </template>
        </el-table-column>
        <template #empty>
          <el-empty
            :image-size="180"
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
      >
      </el-pagination>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import echarts from 'echarts'
import commonChart from '@/components/df-common-chart/index.vue'
import SimpleSearch from '@/components/df-commons/df-search'
import { timeStampToTime } from '@/utils/index'
import { getAlarmData, getAlarmList } from '@/api/dataUpdate/dataUpdate'
export default {
  name: 'alarmCenter',
  components: {
    commonChart,
    'simple-search': SimpleSearch,
  },
  data() {
    return {
      loading: false,
      currentInputVal: '',
      searchTime: '1',
      alarmData: [],
      tableData: [],
      alarmModuleChart: [],
      alarmStatusChart: [],
      optionModelData: {},
      optionStatusData: {},
      alarmStatusFilter: '',
      alarmModuleFilter: '',
      alarmStatusFilterList: [],
      alarmModuleFilterList: [],
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      tableLoad: false,
      sortOrder: '',
      sortBy: '',
    }
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 300
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['告警中心'] || []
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
    this.getChartData()

    this.getAlarmList()
  },
  methods: {
    getImageUrl,
    sortChangeTable(data) {
      // 点击的排序的字段
      let column = data.prop
      let order = data.order

      this.sortBy = order ? column : ''
      this.sortOrder =
        order === 'descending' ? 'desc' : order === 'ascending' ? 'asc' : ''
      this.page.currentpage = 1

      this.getAlarmList()
    },

    getAlarmList(alarmModule = '', alarmStatus = '') {
      this.tableLoad = true
      let timeVal = ''
      switch (this.searchTime) {
        case '1':
          timeVal = timeStampToTime(new Date() - 24 * 3600 * 1000)
          break
        case '3':
          timeVal = timeStampToTime(new Date() - 24 * 3600 * 3 * 1000)
          break
        case '7':
          timeVal = timeStampToTime(new Date() - 24 * 3600 * 7 * 1000)
          break
        case '6':
          timeVal = timeStampToTime(new Date() - 6 * 3600 * 1000)
          break
        case '12':
          timeVal = timeStampToTime(new Date() - 12 * 3600 * 1000)
          break
        default:
          break
      }

      const { currentpage, pagesize } = this.page

      let params = {
        searchTime: timeVal,
        searchName: this.currentInputVal,
        alarmModule: alarmModule,
        alarmStatus: alarmStatus,
        alarmStatusFilter: this.alarmStatusFilter,
        alarmModuleFilter: this.alarmModuleFilter,
        sortOrder: this.sortOrder,
        sortBy: this.sortBy,
        pageNum: currentpage,
        pageSize: pagesize,
      }
      return new Promise((resolve, reject) => {
        getAlarmList(params)
          .then((response) => {
            // 表格数据
            this.tableData = response.data.rows || []

            const total = response.data.total

            this.page.total = total

            this.tableLoad = false
            resolve(response)
          })
          .catch((error) => {
            this.tableLoad = false
            reject(error)
          })
      })
    },
    getChartData(alarmModule = '', alarmStatus = '') {
      this.loading = true
      let timeVal = ''
      switch (this.searchTime) {
        case '1':
          timeVal = timeStampToTime(new Date() - 24 * 3600 * 1000)
          break
        case '3':
          timeVal = timeStampToTime(new Date() - 24 * 3600 * 3 * 1000)
          break
        case '7':
          timeVal = timeStampToTime(new Date() - 24 * 3600 * 7 * 1000)
          break
        case '6':
          timeVal = timeStampToTime(new Date() - 6 * 3600 * 1000)
          break
        case '12':
          timeVal = timeStampToTime(new Date() - 12 * 3600 * 1000)
          break
        default:
          break
      }

      const { currentpage, pagesize } = this.page

      let params = {
        searchTime: timeVal,
        searchName: this.currentInputVal,
        alarmModule: alarmModule,
        alarmStatus: alarmStatus,
        alarmStatusFilter: this.alarmStatusFilter,
        alarmModuleFilter: this.alarmModuleFilter,
        pageNum: currentpage,
        pageSize: pagesize,
      }
      return new Promise((resolve, reject) => {
        getAlarmData(params)
          .then((response) => {
            // 筛选list
            let moduleFilterList = [],
              statusFilterList = []
            response.data.alarmModuleFilterList.forEach((item) => {
              moduleFilterList.push({
                text: item.key,
                value: item.value,
              })
            })
            this.alarmModuleFilterList = moduleFilterList
            response.data.alarmStatusFilterList.forEach((item) => {
              statusFilterList.push({
                text: item.key,
                value: item.value,
              })
            })
            this.alarmStatusFilterList = statusFilterList

            // 图表数据
            this.alarmModuleChart = response.data.alarmModuleChart || []
            this.alarmStatusChart = response.data.alarmStatusChart || []
            this.getModelData(this.alarmModuleChart)
            this.getStatusData(this.alarmStatusChart)

            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    searchHandle(val) {
      this.currentInputVal = val
      this.getAlarmList()
    },
    changeTime() {
      this.orderBy = ''
      this.orderType = ''
      this.getAlarmList()
    },
    // 过滤
    filterChange(filters) {
      if (Array.isArray(filters.levelName)) {
        this.alarmStatusFilter = filters.levelName.join(',')
      }
      if (Array.isArray(filters.alarmmodule)) {
        this.alarmModuleFilter = filters.alarmmodule.join(',')
      }
      this.getAlarmList()
    },
    filterMethod() {
      return true
    },
    // 前端分页
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getAlarmList()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getAlarmList()
    },

    // 点击图表搜索表格
    handleClickModel(param) {
      this.alarmStatusFilter = ''
      this.alarmModuleFilter = ''
      this.$refs.multipleTable.clearFilter()
      this.page.currentpage = 1

      this.getAlarmList(param.name, '')
    },
    handleClickStatus(param) {
      this.alarmStatusFilter = ''
      this.alarmModuleFilter = ''
      this.$refs.multipleTable.clearFilter()

      this.page.currentpage = 1

      this.getAlarmList('', param.name)
    },
    // 告警模块
    getModelData(arr) {
      let option = {
        tooltip: {
          trigger: 'axis',
        },
        grid: {
          left: '5%',
          right: '5%',
          bottom: '10%',
          top: '12%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: arr.map((item) => item.key),
          axisLabel: {
            color: '#747474',
          },
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
          },
        },
        yAxis: {
          type: 'value',
          axisLabel: {
            color: '#747474',
          },
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
          },
        },
        series: [
          {
            type: 'bar',
            data: arr.map((item) => item.value),
            barWidth: '30%',
            label: {
              show: true,
              position: 'top',
              color: '#00c2de',
            },
            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 1,
                    color: '#aeecf5',
                  },
                  {
                    offset: 0,
                    color: '#00c3de',
                  },
                ]),
              },
            },
          },
        ],
      }
      this.optionModelData = { ...option }
    },
    // 告警状态
    getStatusData(arr) {
      this.optionStatusData = {
        tooltip: {
          trigger: 'item',
          formatter: '{b} : {c} ({d}%)',
        },
        series: [
          {
            name: '告警状态',
            type: 'pie',
            radius: '70%',
            center: ['50%', '50%'],
            data: [
              {
                value:
                  (arr.filter((item) => item.key == '一般').length &&
                    arr.filter((item) => item.key == '一般')[0].value) ||
                  '',
                name: '一般',
              },
              {
                value:
                  (arr.filter((item) => item.key == '严重').length &&
                    arr.filter((item) => item.key == '严重')[0].value) ||
                  '',
                name: '严重',
              },
              {
                value:
                  (arr.filter((item) => item.key == '警告').length &&
                    arr.filter((item) => item.key == '警告')[0].value) ||
                  '',
                name: '警告',
              },
            ],
            itemStyle: {
              normal: {
                color: function (params) {
                  var colorList = [
                    {
                      c1: '#aeecf5',
                      c2: '#00c3de',
                    },
                    {
                      c1: '#ff6f6f',
                      c2: '#ffb0b1',
                    },
                    {
                      c1: '#ffc775',
                      c2: '#ffdba3',
                    },
                  ]
                  return new echarts.graphic.LinearGradient(1, 0, 0, 0, [
                    {
                      offset: 0,
                      color: colorList[params.dataIndex].c1,
                    },
                    {
                      offset: 1,
                      color: colorList[params.dataIndex].c2,
                    },
                  ])
                },
                label: {
                  show: true,
                  formatter: '{b}：{d}% \n\n',
                },
                borderColor: '#fff',
                borderWidth: arr.length <= 1 ? 0 : 3,
              },
            },
            labelLine: {
              normal: {
                length2: 60,
              },
            },
          },
        ],
      }
    },
    jumpTo(row) {
      this.$router.push({
        name: 'governanceTracking',
        query: {
          jumpUrl: 'alarmCenter',
          row: row,
        },
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.alarm-center {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  .alarm-box {
    height: 300px;
    padding: 10px 18px;
    background-color: #ffffff;
    border-radius: 4px;
  }
  .content-list {
    height: calc(100% - 310px);
    padding: 15px;
    margin-top: 10px;
    background-color: #ffffff;
    border-radius: 4px;
    .search-bar {
      height: 42px;
    }
    .info {
      color: #00c2de;
    }
    .warning {
      color: #f2ab46;
    }
    .error {
      color: #ff5959;
    }
  }
}
</style>
