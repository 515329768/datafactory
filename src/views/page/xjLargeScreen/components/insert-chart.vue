<template>
  <df-common-chart :option="option" height="100%" unit=""></df-common-chart>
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
      type: Object,
      default: () => ({}),
    },
  },
  computed: {
    option() {
      if (!this.chartData.series) return {}
      return {
        color: ['#72a7ff', '#ffb400'],
        grid: {
          top: '60',
          right: '6px',
          left: '0%',
          bottom: '5%',
          containLabel: true,
        },
        legend: {
          show: true,
          top: 6,
          right: 10,
          itemWidth: 6,
          itemHeight: 6,
          icon: 'roundRect',
          itemGap: 20,
          textStyle: {
            color: '#cacbcc',
          },
        },
        tooltip: {
          trigger: 'axis',
          backgroundColor: 'rgba(7, 15, 54, 0.9)',
          borderColor: 'rgba(171, 185, 252, 0.43)',
          textStyle: {
            color: '#d8dbf0',
          },
        },
        xAxis: {
          data: this.chartData.date,
          boundaryGap: false,
          axisLine: {
            show: false,
          },
          axisLabel: {
            color: '#fff',
          },
        },
        yAxis: [
          {
            name: this.chartData.series[0].unit,
            nameTextStyle: {
              color: 'rgba(195,212,229,0.5)',
            },
            axisLine: {
              show: false,
            },
            max: (value) => {
              return Math.ceil(value.max / 100) * 100 * 2
            },
            axisLabel: {
              color: '#d8dbf0',
            },
            splitLine: {
              show: false,
              lineStyle: {
                color: 'rgba(87,100,162,0.4)',
              },
            },
            splitArea: {
              show: false,
              areaStyle: {
                color: 'rgba(71,84,144,0.1)',
              },
            },
          },
          {
            name: this.chartData.series[1].unit,
            splitNumber: 5,
            nameTextStyle: {
              color: 'rgba(195,212,229,0.5)',
            },
            axisLine: {
              show: false,
            },
            axisLabel: {
              color: '#d8dbf0',
            },
            splitLine: {
              show: true,
              lineStyle: {
                color: 'rgba(87,100,162,0.4)',
              },
            },
            splitArea: {
              show: true,
              areaStyle: {
                color: 'rgba(71,84,144,0.1)',
              },
            },
          },
        ],
        series: [
          {
            name: this.chartData.series[0].name,
            type: 'line',
            symbol: 'none',
            lineStyle: {
              width: 1,
            },
            smooth: true,
            areaStyle: {
              shadowColor: '#72a7ff',
              shadowBlur: 20,
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(114,167,255,0.1)' },
                { offset: 1, color: 'transparent' },
              ]),
            },
            data: this.chartData.series[0].data,
          },
          {
            name: this.chartData.series[1].name,
            type: 'line',
            symbol: 'none',
            yAxisIndex: 1,
            lineStyle: {
              width: 1,
            },
            smooth: true,
            areaStyle: {
              shadowColor: '#ffb400',
              shadowBlur: 20,
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(255,180,0,0.1)' },
                { offset: 1, color: 'transparent' },
              ]),
            },
            data: this.chartData.series[1].data,
          },
        ],
      }
    },
  },
}
</script>
