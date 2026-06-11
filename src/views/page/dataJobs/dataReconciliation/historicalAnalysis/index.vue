<template>
  <div class="historical-analysis">
    <div class="historical-analysis-inner">
      <div class="historical-analysis-form">
        <div class="title sub-title">历史趋势图</div>
        <div class="select">
          <span>
            历史数据：
            <el-select
              size="small"
              placeholder="请选择天数"
              @change="getDaysType"
              v-model="queryPeriod"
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
        </div>
      </div>

      <div id="historicalEcharts" class="chart"></div>
      <div class="title sub-title">下发历史记录</div>
      <transition name="fade">
        <el-table
          stripe
          class="table-lined"
          tooltip-effect="light"
          style="width: 100%"
          align="center"
          size="small"
          header-align="center"
          v-loading="loading"
          :data="tableData"
        >
          <template v-for="item in tableColumns">
            <el-table-column
              v-if="item.prop === 'updateResult'"
              :prop="item.prop"
              :label="item.label"
              align="center"
              column-key="updateResult"
              show-overflow-tooltip
            >
              <template #default="scope">
                <span v-if="scope.row.updateResult !== '异常'">{{
                  scope.row.updateResult
                }}</span>
                <el-popover placement="top" width="400" trigger="hover" v-else>
                  <div class="tips-div">
                    {{ scope.row.updateResultDescribe }}
                  </div>
                  <template #reference><div>
                    <div
                      class="update-text"
                      :class="[
                        'update-text',
                        { 'row-item-error': scope.row.updateResult === '异常' },
                      ]"
                    >
                      {{ scope.row.updateResult }}
                    </div>
                  </div></template>
                </el-popover>
              </template>
            </el-table-column>

            <el-table-column
              v-else
              :prop="item.prop"
              :label="item.label"
              :width="item.width"
              align="center"
              :sortable="item.sortable"
              show-overflow-tooltip
            ></el-table-column>
          </template>
          <template #empty>
            <el-empty :image-size="300" :image="emptyImage"></el-empty>
          </template>
        </el-table>
      </transition>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import echarts from '@/plugins/echarts'
import { queryHistoryStatInfo } from '@/api/deliveryMonitoring'
import { HistoryTableColumns, DayOptions } from './config'
import isEqual from 'lodash/isEqual'

export default {
  name: 'historicalAnalysis',
  data() {
    return {
      chart: null,
      tableData: [], // 表格数据
      tableColumns: HistoryTableColumns, // 表格配置数据
      dayOptions: DayOptions,
      queryPeriod: 7,
      loading: false,
      dateArr: [],
      pushDataArr: [],
      receiverArr: [],
      emptyImage: getImageUrl('@/assets/image/nodata.png'),
      query: {},
    }
  },
  created() {
    this.query = this.$route.query
  },
  activated() {
    if (!isEqual(this.query, this.$route.query)) {
      this.query = Object.assign({}, this.$route.query)
      this.queryHistoryStatInfoFn(true)
    }
  },

  mounted() {
    this.queryHistoryStatInfoFn(true)
  },
  methods: {
    getOptions() {
      return {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
          },
        },
        legend: {
          data: ['总队推送数据量', '地市接收数据量'],
        },
        toolbox: {
          show: true,
          orient: 'vertical',
          left: 'right',
          top: 'center',
        },
        xAxis: [
          {
            type: 'category',
            axisTick: { show: false },
            data: this.dateArr,
          },
        ],
        yAxis: [
          {
            type: 'value',
          },
        ],
        series: [
          {
            name: '总队推送数据量',
            type: 'bar',
            barGap: 0,
            // label: labelOption,
            color: '#CAF982',
            emphasis: {
              focus: 'series',
            },
            data: this.pushDataArr,
          },
          {
            name: '地市接收数据量',
            type: 'bar',
            // label: labelOption,
            color: '#49A9EE',
            emphasis: {
              focus: 'series',
            },
            data: this.receiverArr,
          },
        ],
        dataZoom: [{ type: 'inside' }, { type: 'slider' }],
      }
    },
    /**
     * @description echarts 初始化
     */
    initChart() {
      this.chart = echarts.init(document.getElementById('historicalEcharts'))
      const options = this.getOptions()
      this.chart.setOption(options)
      window.addEventListener('resize', () => {
        this.chart.resize()
      })
    },
    /**
     * @description echarts options
     */
    getDaysType(val) {
      this.queryPeriod = val
      this.$nextTick(() => {
        this.queryHistoryStatInfoFn(false)
      })
    },
    /**
     * @description 获取接口数据
     */
    queryHistoryStatInfoFn(init) {
      const { objEngName, cityName, exchangePosition, objChiName } = this.query

      const params = {
        objEngName,
        cityName,
        exchangePosition,
        queryPeriod: this.queryPeriod,
        objChiName,
      }
      this.loading = true

      queryHistoryStatInfo(params)
        .then((res) => {
          if (res && res.data) {
            const { barGraphList, statInfoMonitorDTOList } = res.data || {
              barGraphList: [],
              statInfoMonitorDTOList: [],
            }
            this.dateArr = barGraphList.map((item) => item.dataDate)
            this.pushDataArr = barGraphList.map((item) => item.pushDataCount)
            this.receiverArr = barGraphList.map(
              (item) => item.receiverDataCount
            )
            this.tableData = statInfoMonitorDTOList || []
            this.$nextTick(() => {
              init && this.initChart()
              if (!init) {
                const options = this.getOptions()
                this.chart.setOption(options)
                this.chart.setOption({
                  dataZoom: [
                    {
                      type: 'inside',
                      start: 0,
                      end: this.queryPeriod === 7 ? 100 : 30,
                    },
                  ],
                })
              }
            })
          }
        })
        .catch((err) => {
          this.dateArr = []
          this.pushDataArr = []
          this.receiverArr = []
          this.tableData = []
          if (!init) {
            this.$nextTick(() => {
              const options = this.getOptions()
              this.chart.setOption(options)
            })
          }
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
    overflow: auto;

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
.title {
  margin-bottom: 10px;
}
</style>
