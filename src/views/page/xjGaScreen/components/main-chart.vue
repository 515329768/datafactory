<template>
  <df-common-chart :option="option" height="100%" unit=""></df-common-chart>
</template>

<script>
import commonChart from '@/components/df-common-chart/index.vue'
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
      if (!this.chartData.classData || !this.chartData.gradeData) return {}
      const center = ['51.2%', '43%']
      return {
        grid: {
          top: '60',
          right: '0%',
          left: '0%',
          bottom: '5%',
          containLabel: true,
        },
        legend: [
          {
            data: this.chartData.gradeData.map((item) => item.label),
            formatter: (name) => {
              const res = this.chartData.gradeData.find((v) => v.label === name)
              return ` ${name}    ${res.value}`
            },
            top: 60,
            left: 40,
            itemWidth: 6,
            itemHeight: 6,
            icon: 'roundRect',
            itemGap: 20,
            orient: 'vertical',
            textStyle: {
              color: '#fff',
              fontSize: 16,
            },
          },
          {
            data: this.chartData.classData.map((item) => item.label),
            formatter: (name) => {
              const res = this.chartData.classData.find((v) => v.label === name)
              return ` ${name}    ${res.value}`
            },
            top: 20,
            right: 20,
            itemWidth: 6,
            itemHeight: 6,
            icon: 'roundRect',
            itemGap: 20,
            orient: 'vertical',
            textStyle: {
              color: '#fff',
              fontSize: 16,
            },
          },
        ],
        tooltip: {
          trigger: 'item',
          backgroundColor: 'rgba(7, 15, 54, 0.9)',
          borderColor: 'rgba(171, 185, 252, 0.43)',
          textStyle: {
            color: '#d8dbf0',
          },
        },
        series: [
          {
            name: this.chartData.name,
            type: 'pie',
            data: this.chartData.gradeData.map((item) => ({
              name: item.label,
              value: item.value,
            })),
            radius: ['30%', '45%'],
            center,
            labelLine: {
              show: false,
            },
            label: {
              show: false,
            },
            itemStyle: {
              color(colors) {
                const colorArr = ['#01b7ff', '#00ff1f', '#d7ff00', '#ff9000']
                return colorArr[colors.dataIndex]
              },
            },
            markPoint: {
              tooltip: {
                show: false,
              },
              symbolSize: 0.01,
              label: {
                show: true,
                position: ['-20', '-20'],
                formatter: ({ seriesName }) => {
                  return `${seriesName.slice(0, 2)}\n${seriesName.slice(2)}`
                },
                color: '#fff',
                fontSize: 20,
                fontWeight: 'bold',
              },
              data: [
                {
                  name: this.chartData.name,
                  x: center[0],
                  y: center[1],
                },
              ],
            },
          },
          {
            name: this.chartData.name,
            type: 'pie',
            data: this.chartData.classData.map((item) => ({
              name: item.label,
              value: item.value,
            })),
            radius: ['64%', '80%'],
            center,
            labelLine: {
              show: false,
            },
            label: {
              show: false,
            },
            itemStyle: {
              color(colors) {
                const colorArr = [
                  '#fe3839',
                  '#fd7d36',
                  '#bde455',
                  '#00fdc6',
                  '#b300fc',
                  '#6345fb',
                  '#fdc100',
                  '#1cf2fa',
                  '#a3f701',
                  '#01feae',
                  '#3c7bfc',
                ]
                return colorArr[colors.dataIndex]
              },
            },
          },
        ],
      }
    },
  },
}
</script>
