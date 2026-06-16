<template>
  <div class="historical-analysis">
    <div class="historical-analysis-inner">
      <div class="title base-title">{{ title }}</div>
      <div class="historical-analysis-form">
        <div class="title sub-title">历史趋势图</div>
        <div class="select">
          <span>
            历史数据：
            <el-select
              size="small"
              placeholder="请选择天数"
              @change="getDaysType"
              v-model="days"
              style="width: 100px"
            >
              <el-option
                v-for="item in dayOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </span>
          <span>
            数据量类型：
            <multiple-select
              :options="dataTypeOptions"
              placeholder="请选择数据量类型"
              @change="getDataType"
            ></multiple-select>
          </span>
          <span class="ml-10">
            时间类型：
            <multiple-select
              :options="timeTypeOptions"
              placeholder="请选择时间类型"
              @change="getTimeType"
            ></multiple-select>
          </span>
        </div>
      </div>

      <div id="historicalEcharts" class="chart"></div>
      <div class="title sub-title">下发历史记录</div>
      <transition name="fade">
        <df-table-main
          v-if="tableRendering"
          class="mt-15"
          height="calc(100vh - 615px)"
          max-height="calc(100vh - 615px)"
          :data="tableData"
          :pageConfig="pageConfig"
          :columns="tableColumns"
          size="small"
        ></df-table-main>
      </transition>
    </div>
  </div>
</template>

<script>
import echarts from '@/plugins/echarts'
import { DfTableMain } from '@/components/df-table-main'
import { MultipleSelect } from './components'
import { getIssueHistoryBill } from '@/api/distributeAccount'
import { formatDateDayjs } from '@/utils/dayjs'
import {
  TableColumns,
  TimeTypeOptions,
  DataTypeOptions,
  ChartSeriesData,
  ChartOptions,
  DayOptions,
} from './config/historical-config'
import errorMessage from './mxins/error-message'
import { objectFreeze } from '@/utils'
import isEqual from 'lodash/isEqual'

export default {
  name: 'historicalComparisonAnalysis',
  components: { DfTableMain, MultipleSelect },
  mixins: [errorMessage],
  computed: {
    title() {
      return this.query.dataNameZh || this.query.dataNameEn
    },
  },
  data() {
    return {
      chart: null,
      pageConfig: {
        pageNo: 1,
        limit: 10,
        sizes: [10, 20, 40],
        total: 0,
      }, // 页脚数据
      tableData: [], // 表格数据
      tableColumns: objectFreeze(TableColumns), // 表格配置数据
      timeTypeOptions: objectFreeze(TimeTypeOptions), // 时间类型数据
      dataTypeOptions: objectFreeze(DataTypeOptions), // 数据量类型数据
      dayOptions: objectFreeze(DayOptions),
      dataTypes: [], // 数据量类型数据
      timeTypes: [], // 时间类型数据
      days: 7,
      rendering: false, // 数据加载判断
      tableRendering: true, // 重新刷新表格
      tableTimer: null, // 时间
      query: {}, // 数据
      chartAllData: {}, // 存储数据
    }
  },
  created() {
    this.initChartData()
    this.query = this.$route.query
  },

  activated() {
    if (!isEqual(this.queryValue, this.$route.query)) {
      this.query = this.$route.query
      this._getIssueHistoryBill(true)
    }
  },

  mounted() {
    this._getIssueHistoryBill(true)
  },
  methods: {
    /**
     * @description 设置echarts一些数据
     */
    initChartData() {
      ChartOptions.xAxis[0].data = []
      this.dataTypeOptions.forEach((item) => {
        this.dataTypes.push(item.value)
        this.chartAllData[item.value] = []
      })
      this.timeTypeOptions.forEach((item) => {
        this.timeTypes.push(item.value)
        this.chartAllData[item.value] = []
      })
      this.chartAllData.baseTime = []
      this.setSeriesData()
    },
    /**
     * @description echarts 初始化
     */
    initChart() {
      this.chart = echarts.init(document.getElementById('historicalEcharts'))
      this.chart.setOption(ChartOptions)

      window.addEventListener('resize', () => {
        this.chart.resize()
      })
      this.rendering = true
    },
    /**
     * @description 设置SeriesData
     */
    setSeriesData() {
      const currentKeys = [...this.dataTypes, ...this.timeTypes, 'baseTime']
      const delSeries = []
      ChartOptions.series = ChartSeriesData.filter((item) => {
        const flag = currentKeys.includes(item.tagSelected)
        if (!flag) delSeries.push(item.tagSelected)
        return flag
      })
      this.chart && this.chart.setOption(ChartOptions, true)
      this.chart.setOption({
        dataZoom: [
          {
            type: 'inside',
            start: 0,
            end: this.days === 7 ? 100 : 30,
          },
        ],
      })
      this.setTableColumns(delSeries)
    },
    /**
     * @description 设置tableColumns
     */
    setTableColumns(delSeries) {
      this.tableRendering = false
      this.tableColumns = TableColumns.filter((item) => {
        return !delSeries.includes(item.prop)
      })
      if (this.tableTimer) clearTimeout(this.tableTimer)
      this.tableTimer = setTimeout(() => {
        this.tableRendering = true
      }, 200)
    },
    /**
     * @description echarts options
     */
    getDataType(val) {
      this.dataTypes = val
      this.setSeriesData()
    },
    /**
     * @description echarts options
     */
    getTimeType(val) {
      this.timeTypes = val
      this.setSeriesData()
    },

    /**
     * @description echarts options
     */
    getDaysType(val) {
      this.days = val
      this._getIssueHistoryBill()
    },
    /**
     * @description 获取接口入参
     */
    getParam(data) {
      const { checkTime, relatedId } = this.$route.query

      return {
        checkTime: formatDateDayjs(checkTime),
        relatedId,
        days: this.days,
        ...data,
      }
    },
    /**
     * @description 获取接口入参
     */
    setChartData(list) {
      ChartOptions.xAxis[0].data = []
      this.dataTypes.forEach((key) => {
        this.chartAllData[key] = []
      })
      this.timeTypes.forEach((key) => {
        this.chartAllData[key] = []
      })
      this.chartAllData.baseTime = []

      list.forEach((item) => {
        item.checkTime &&
          ChartOptions.xAxis[0].data.push(
            formatDateDayjs(item.checkTime, 'MM-DD') //YYYY-MM-DD
          )
        this.dataTypes.forEach((key) => {
          this.chartAllData[key].push(item[key])
        })
        this.timeTypes.forEach((key) => {
          this.chartAllData[key].push(formatDateDayjs(item[key], 'HH') || 0)
        })
        // 2023-09-13为前缀，方便转小时，页面中不展示
        const baseTime = item.baseTime
          ? formatDateDayjs('2023-09-13 ' + item.baseTime, 'HH')
          : 0
        this.chartAllData.baseTime.push(baseTime)
      })
      ChartOptions.series.forEach((item) => {
        item.data = this.chartAllData[item.tagSelected]
      })
      ChartOptions.__result = list
    },

    /**
     * @description 获取接口数据
     */
    _getIssueHistoryBill(init) {
      const params = this.getParam()

      getIssueHistoryBill(params)
        .then((res) => {
          if (res.status === 0) return this._showEorrMessage(res.message)
          if (res && res.data) {
            this.tableData = res.data
            this.setChartData(res.data)
            init && this.initChart()
            if (!init) {
              this.chart.setOption(ChartOptions)
              this.chart.setOption({
                dataZoom: [
                  {
                    type: 'inside',
                    start: 0,
                    end: this.days === 7 ? 100 : 30,
                  },
                ],
              })
            }
          }
        })
        .catch((err) => {
          this._showEorrMessage(err.message)
        })
        .finally(() => {
          this.loading = false
        })
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/main-content';
.historical-analysis {
  @include content;
  &-inner {
    @include contentInner;
    .title {
      font-size: 14px;
      color: #333;
      font-weight: bold;
    }
    .base-title {
      text-align: center;
    }
    .chart {
      width: 100%;
      height: 360px;
      margin-top: 5px;
    }
    .historical-analysis-form {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      color: #818590;
      margin-top: 10px;
    }
    .mt-10 {
      margin-top: 10px;
    }
    .mt-15 {
      margin-top: 15px;
    }
    .ml-10 {
      margin-left: 10px;
    }
  }
}
</style>
