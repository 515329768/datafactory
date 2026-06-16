<template>
  <df-common-chart :option="option" height="100%" unit=""></df-common-chart>
</template>

<script>
import commonChart from '@/components/df-common-chart/index.vue'
import * as echarts from 'echarts'
import dotImg from '@/assets/xj_ga/bar_dot.png'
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
      default: () => ['#01f7f2', '#021422'],
    },
  },
  computed: {
    option() {
      return {
        grid: {
          top: '20',
          right: '5%',
          left: '0%',
          bottom: '0%',
          containLabel: true,
        },
        legend: {
          show: false,
        },
        tooltip: {
          trigger: 'axis',
          backgroundColor: 'rgba(7, 15, 54, 0.9)',
          borderColor: 'rgba(171, 185, 252, 0.43)',
          textStyle: {
            color: '#d8dbf0',
          },
        },
        yAxis: {
          type: 'value',
          axisLabel: {
            color: '#fbfbfb',
          },
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: '#202f44',
            },
          },
          splitNumber: 3,
        },
        xAxis: [
          {
            type: 'category',
            data: this.chartData.map((item) => item.label),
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
            data: this.chartData.map((item) => item.value),
            itemStyle: {
              barBorderRadius: 6,
              color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                { offset: 0, color: this.linearColors[0] },
                { offset: 1, color: this.linearColors[1] },
              ]),
            },
            markPoint: {
              symbol: `image://` + dotImg,
              symbolSize: 11,
              symbolOffset: [0, -6],
              data: this.chartData
                .map((item) => item.value)
                .map((v, i) => ({ coord: [i, v] })),
              label: {
                show: false,
              },
              tooltip: {
                show: false,
              },
            },
          },
        ],
      }
    },
  },
}
</script>
