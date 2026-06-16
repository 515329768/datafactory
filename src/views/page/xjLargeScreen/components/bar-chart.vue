<template>
  <div class="bar-chart-cont">
    <div class="bar-chart-unit">单位：万次</div>
    <div class="bar-chart-body">
      <div class="bar-chart-left">
        <div class="label-box">
          <div class="label" v-for="(item, index) in newChartData" :key="index">
            <div :class="{ marquee: item.label.length > 8 }">
              {{ item.label }}
            </div>
          </div>
        </div>
      </div>
      <div class="bar-chart-content">
        <df-common-chart :option="option" height="100%" unit=""></df-common-chart>
      </div>
    </div>
  </div>
</template>

<script>
import commonChart from '@/components/df-common-chart/index.vue'
import * as echarts from 'echarts'
export default {
  components: {
    commonChart,
  },
  props: {
    chartData: {
      type: Array,
      default: () => [],
    },
    linearColors: {
      type: Array,
      default: () => ['#053363', '#0570a1'],
    },
  },
  watch: {
    chartData: {
      handler(newValue) {
        const list = this.dataSort(newValue)
        this.newChartData = list
        this.newChartValueData = this.setChartValueData(list)
        this.option = this.getOption()
      },
      deep: true,
    },
  },
  data() {
    return {
      newChartData: [],
      newChartValueData: [],
      option: {},
    }
  },
  methods: {
    /**
     * @description 排序
     * @param {Number} list 柱状图数据
     */
    dataSort(list) {
      if (list && list.length) {
        const newList = JSON.parse(JSON.stringify(list))
        newList.sort(function (a, b) {
          return b.value - a.value
        })
        return newList
      }
      return list
    },
    /**
     * @description 设置数据
     * @param {Number} list 柱状图数据
     */
    setChartValueData(list) {
      const arr = []
      list.forEach((item) => {
        arr.push(item.value)
      })
      return arr.reverse()
    },
    /**
     * @description 柱状图option
     */
    getOption() {
      const { newChartValueData, newChartData } = this
      const maxData = newChartValueData.length
        ? newChartValueData[newChartValueData.length - 1]
        : 0
      return {
        color: ['#72a7ff', '#ffb400'],
        grid: {
          top: '10',
          right: '5%',
          left: '0%',
          bottom: '-6%',
          containLabel: true,
        },
        legend: {
          show: false,
        },
        tooltip: {
          show: false,
        },
        xAxis: {
          type: 'value',
          max: maxData,
          show: false,
          boundaryGap: false,
        },
        yAxis: [
          {
            type: 'category',
            data: newChartValueData,
            position: 'right',
            axisLine: {
              show: false,
            },
            axisTick: {
              show: false,
            },
            axisLabel: {
              color: '#fbfbfb',
            },
            splitLine: {
              show: false,
            },
            splitArea: {
              show: false,
            },
          },
        ],
        series: [
          {
            type: 'bar',
            barWidth: 12,
            z: 12,
            data: newChartValueData,
            barGap: '-100%',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                { offset: 0, color: this.linearColors[0] },
                { offset: 1, color: this.linearColors[1] },
              ]),
            },
            //sort: "descending"
            //sort: "ascending"
          },
        ],
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@keyframes marquee {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-100%);
  }
}
.bar-chart-cont {
  position: relative;
  height: 100%;
  .bar-chart-unit {
    color: rgba(195, 212, 229, 0.5);
    position: absolute;
    top: 0;
    right: 10px;
    font-size: 12px;
  }
  .bar-chart-body {
    height: 100%;
    display: flex;
    .bar-chart-left {
      width: 112px;
      height: 100%;
      flex-shrink: 0;
      flex-grow: 0;
      display: flex;
      margin-right: 2px;
      overflow: visible;
      .label-box {
        margin-top: 8%;
        padding-bottom: 7%;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        width: 100%;
        .label {
          font-size: 12px;
          color: #fbfbfb;
          width: 100%;
          position: relative;
          overflow: hidden;
          height: 14px;
          .marquee {
            position: absolute;
            white-space: nowrap;
            animation: marquee 10s linear infinite;
          }
        }
      }
    }
    .bar-chart-content {
      height: 100%;
      flex-shrink: 1;
      flex-grow: 1;
    }
  }
}
</style>
