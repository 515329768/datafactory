<template>
  <div class="data-access-volume">
    <SubTitle title="数据接入量" pyTitle="SHUJUJIERULIANG" />
    <df-common-chart
      class="chart"
      v-if="rendering"
      :height="height"
      :option="option"
      unit="px"
    />
  </div>
</template>

<script>
import SubTitle from './SubTitle'
import CommonChart from '@/components/df-common-chart/index.vue'
export default {
  name: 'DataAccessVolume',
  components: {
    SubTitle,
    CommonChart,
  },
  props: {
    data: {
      type: Array,
      default: () => {
        return []
      },
    },
  },
  watch: {
    data: {
      handler(newValue) {
        this.option = this.getOption(newValue)
      },
      deep: true,
    },
  },
  mounted() {
    this._resizeHandler()
    window.addEventListener('resize', this._resizeHandler)
  },
  beforeDestroy() {
    window.removeEventListener('resize', this._resizeHandler)
    clearTimeout(this.timer)
  },
  data() {
    return {
      option: {},
      height: '220',
      rendering: true,
      timer: null,
    }
  },
  created() {},
  methods: {
    /**
     * @description: 设置高度
     */
    _resizeHandler() {
      this.height = document.documentElement.clientHeight > 980 ? '310' : '210'
      this.rendering = false
      clearTimeout(this.timer)
      this.timer = setTimeout(() => {
        this.rendering = true
      }, 200)
    },
    /**
     * @description: 设置图表的option
     * @param {Object} data 接口返回的数据
     */
    getOption(data) {
      if (!data || !data.length) data = []
      const xAxisData = data[0].pushDates
      const seriesData = []
      const legendData = []
      data.forEach((item) => {
        const seriesItem = {
          name: item.dataType,
          type: 'line',
          smooth: true,
          data: item.dataSums,
          symbol: 'circle',
          symbolSize: 5,
          //itemStyle: { color: "#00f2fe" },
        }
        seriesData.push(seriesItem)
        legendData.push(item.dataType)
      })
      return {
        tooltip: {
          trigger: 'axis',
        },
        grid: {
          //位置
          x: '7%',
          y: '13%',
          x2: '1%',
          y2: '10%',
        },
        legend: {
          //图例
          left: 'right',
          x: '75%',
          icon: 'rect',
          itemWidth: 10,
          itemHeight: 2,
          itemGap: 12,
          //data: ["数据下发", "科信", "分光"],
          data: legendData,
          textStyle: {
            color: '#fff',
            fontSize: 10,
          },
        },
        calculable: true,
        xAxis: {
          type: 'category',
          data: xAxisData,
          axisLine: {
            show: true,
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.1)',
              width: 1,
            },
          },
          axisLabel: {
            formatter: '{value}',
            textStyle: {
              color: '#fff',
            },
            interval: 0,
          },
          splitLine: {
            show: false,
          },
        },
        yAxis: {
          type: 'value',
          axisLine: {
            show: false,
          },
          axisLabel: {
            formatter: '{value}',
            color: '#fff',
          },
          splitLine: {
            show: true,
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.1)',
              width: 1,
              type: 'dashed',
            },
          },
        },
        series: seriesData,
        // series: [
        //   {
        //     name: "数据下发",
        //     type: "line",
        //     smooth: true,
        //     data: passCounts,
        //     symbol: "circle",
        //     symbolSize: 5,
        //     itemStyle: { color: "#00f2fe" },
        //   },
        //   {
        //     name: "科信",
        //     type: "line",
        //     smooth: true,
        //     data: missCounts,
        //     symbol: "circle",
        //     symbolSize: 5,
        //     itemStyle: { color: "#ffc13a" },
        //   },
        //   {
        //     name: "分光",
        //     type: "line",
        //     smooth: true,
        //     data: a,
        //     symbol: "circle",
        //     symbolSize: 5,
        //     itemStyle: { color: "#00e285" },
        //   }
        // ]
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.data-access-volume {
  width: 100%;
  .chart {
    margin-top: 10px;
  }
}
@media screen and (min-width: 1900px) and (min-height: 981px) {
  .data-access-volume {
    width: 100%;
    .chart {
      margin-top: 20px;
    }
  }
}
</style>
