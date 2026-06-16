<template>
  <el-card>
    <div class="title">质量告警趋势</div>
    <div class="chart-wrap">
      <df-common-chart
        :option="options"
        height="100%"
        id="alarmTrendChart"
        unit=""
        :loading="loading"
      ></df-common-chart>
    </div>
  </el-card>
</template>

<script>
import { getAlarmTrend } from '@/api/qualityHome'
import commonChart from '@/components/df-common-chart/index.vue'

export default {
  props: {},
  components: {
    commonChart,
  },
  data() {
    return {
      legendData: ['质量核检数据', '工作流核检数据', '上报核检数据'],
      gzlData: [],
      sbxtData: [],
      sjzjData: [],
      dateArr: [],
      loading: false,
    }
  },
  created() {
    this.getAlarmTrendSjzjFn()
    this.getAlarmTrendGzlFn()
    this.getAlarmTrendSbxtFn()
  },
  computed: {
    options() {
      return {
        color: ['#f08921', '#00c2de', '#3478fb'],
        tooltip: {
          trigger: 'axis',
        },
        legend: {
          left: 'right',
          data: this.legendData,
          show: this.legendData.length > 0,
        },
        grid: {
          left: '3%',
          right: '3%',
          bottom: '3%',
          containLabel: true,
        },
        calculable: true,
        yAxis: [
          {
            type: 'value',
            name: '',
            alignTicks: true, // 使两个 y 轴对齐
            axisLine: {
              lineStyle: {
                color: '#eeeff0',
              },
            },
            axisLabel: {
              color: '#666',
              formatter: '{value}',
            },
          },
        ],
        series: [
          {
            name: '质量核检数据',
            type: 'line',
            barGap: 0,
            emphasis: {
              focus: 'series',
            },
            data: this.sjzjData,
            // yAxisIndex: 0, // 使用主 y 轴（即 yAxis）
          },
          {
            name: '工作流核检数据',
            type: 'line',
            barGap: 0,
            emphasis: {
              focus: 'series',
            },
            data: this.gzlData,
            // yAxisIndex: 1, // 使用主 y 轴（即 yAxis）
          },
          {
            name: '上报核检数据',
            type: 'line',
            barGap: 0,
            emphasis: {
              focus: 'series',
            },
            data: this.sbxtData,
            // yAxisIndex: 1, // 使用主 y 轴（即 yAxis）
          },
        ],
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: this.dateArr,
          axisLine: {
            lineStyle: {
              color: '#eeeff0',
            },
          },

          axisLabel: {
            color: '#666',
            formatter: '{value}',
          },
        },
        dataZoom: [{ type: 'inside' }],
      }
    },
  },

  methods: {
    init() {
      this.loading = true
      Promise.all([
        this.getAlarmTrendSjzjFn(),
        this.getAlarmTrendGzlFn(),
        this.getAlarmTrendSbxtFn(),
      ])
        .then((res) => {
          this.loading = false
        })
        .catch((err) => {
          this.loading = false
        })
    },
    getAlarmTrendSjzjFn() {
      return new Promise((reslove, reject) => {
        getAlarmTrend({ type: 'SJZJ' })
          .then((res) => {
            let obj = res.data || {}
            let dates = []
            let arr = []
            Object.keys(obj).forEach((key) => {
              dates.push(key)
              arr.push(obj[key])
            })
            this.sjzjData = arr

            this.dateArr = dates
            reslove(true)
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    getAlarmTrendGzlFn() {
      return new Promise((reslove, reject) => {
        getAlarmTrend({ type: 'GZL' })
          .then((res) => {
            let obj = res.data || {}
            let arr = []
            Object.keys(obj).forEach((key) => {
              arr.push(obj[key])
            })
            this.gzlData = arr
            reslove(true)
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    getAlarmTrendSbxtFn() {
      return new Promise((reslove, reject) => {
        getAlarmTrend({ type: 'SBXT' })
          .then((res) => {
            let obj = res.data || {}
            let dates = []
            let arr = []
            Object.keys(obj).forEach((key) => {
              dates.push(key)
              arr.push(obj[key])
            })
            this.sbxtData = arr
            reslove(true)
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
  },
  unmounted() {},
}
</script>

<style lang="scss" scoped>
.title {
  font-family: 'MicrosoftYaHei';
  font-size: 16px;
  line-height: 22px;
  color: #141736;
  font-weight: bold;
  &::before {
    content: '';
    display: inline-block;
    width: 4px;
    height: 16px;
    background-color: #00c2de;
    margin-right: 12px;
  }
}
.chart-wrap {
  height: 360px;
  flex-shrink: 1;
  flex-grow: 1;
}
</style>
