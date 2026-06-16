<template>
  <div class="qualityTrend">
    <div class="modelTitle">存储数据质量变化趋势</div>
    <df-common-chart
      id="qualityTrend_main"
      :height="`340`"
      :option="optionData"
      v-loading="isLoading"
      element-loading-spinner="false"
      :element-loading-text="tipText"
    ></df-common-chart>
  </div>
</template>

<script>
import { dateQualityTrend } from '@/api/reporter'
import { getPreDays } from '@/utils/validate.js'
import commonChart from '@/components/df-common-chart/index.vue'
export default {
  name: 'qualityTrend',
  components: { commonChart },
  data() {
    return {
      isLoading: true,
      errorFlag: false,
      errorMessage: '',
      chartLineGraph: null,
      seriesData: [],
      //日期参数
      paramDates: [],
      optionData: {},
      tipText: '正在加载',
    }
  },
  props: {
    dates: {
      type: String,
    },
  },
  mounted() {
    this.getDateQualityTrendData()
  },
  methods: {
    /**
     * 调用后台方法获取数据
     */
    getDateQualityTrendData() {
      let self = this
      let _this = this
      // let params = {
      //     dateStrList: getPreDays(5).join(',')
      // }
      return new Promise((resolve, reject) => {
        dateQualityTrend()
          .then((response) => {
            let result = { ...response.data }
            let category = []
            let missValue = []
            let passValue = []
            category = Object.keys(result)
            for (let i in result) {
              missValue.push(result[i].missCount)
              passValue.push(result[i].passCount)
            }
            self.getOption(category, passValue, missValue)
            resolve(response)

            self.isLoading = false
          })
          .catch((error) => {
            self.isLoading = false
            reject(error)
          })
      })
    },
    /**
     * 图表配置项
     */
    getOption(categoryData, passValue, missValue) {
      this.optionData = {
        tooltip: {
          trigger: 'axis',
        },
        grid: {
          //位置
          x: '7%',
          y: '13%',
          x2: '7%',
          y2: '10%',
        },
        legend: {
          //图例
          x: '75%',
          icon: 'rect',
          itemWidth: 18,
          itemHeight: 7,
          itemGap: 18,
          data: ['合格', '不合格'],
        },
        calculable: true,
        xAxis: [
          {
            type: 'category',
            name: '(次)',
            nameTextStyle: { color: '#606266' },
            boundaryGap: false,
            data: categoryData,
            axisLine: {
              lineStyle: {
                color: '#dcdfe6',
                width: 1,
                type: 'solid',
              },
            },
            axisLabel: {
              color: '#606266',
              interval: 0,
              //横坐标日期两行显示
              formatter: function (value) {
                let firstTemp = value.substring(0, 4) + '\n'
                let sencondTemp =
                  value.substring(5, 7) + '-' + value.substring(8, value.length)
                return firstTemp + sencondTemp
              },
            },
            axisTick: { show: false },
            splitLine: {
              show: true,
              lineStyle: {
                color: '#dcdfe6',
                width: 1,
                type: 'dashed',
              },
            },
          },
        ],
        yAxis: [
          {
            type: 'value',
            axisLine: {
              lineStyle: {
                color: '#dcdfe6',
                width: 1,
                type: 'solid',
              },
            },
            axisLabel: {
              formatter: '{value}',
              color: '#606266',
            },
            axisTick: {
              show: true,
              interval: 2,
            },
            splitLine: { show: false },
          },
        ],
        series: [
          {
            name: '合格',
            type: 'line',
            data: passValue,
            symbol: 'circle',
            symbolSize: 5,
            itemStyle: { color: '#409eff' },
          },
          {
            name: '不合格',
            type: 'line',
            data: missValue,
            symbol: 'circle',
            symbolSize: 5,
            itemStyle: { color: '#f5494d' },
          },
        ],
      }
    },
  },
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';
</style>

<style>
.qualityTrend .el-loading-text {
  word-break: break-all;
}
</style>
