<template>
  <df-common-chart height="380" :option="option" v-loading="loading" />
</template>

<script>
import CommonChart from '@/components/df-common-chart/index.vue'
import { dateQualityTrend } from '@/api/dataQuality/qualityManage'
export default {
  name: 'DateQualityTrend',
  components: {
    CommonChart,
  },
  data() {
    return {
      option: {},
      loading: false,
    }
  },
  mounted() {
    // this.option = this.getOption({
    //   "2022-09-03 12:12:12": { missCount: 11, passCount: 11 },
    //   "2022-09-04 12:12:12": { missCount: 12, passCount: 14 },
    // });
    this.getData()
  },
  methods: {
    /**
     * @description: 获取数据，设置图表数据
     */
    getData() {
      this.loading = true
      dateQualityTrend()
        .then((res) => {
          this.option = this.getOption(res.data)
        })
        .catch((err) => {
          this.$message.error(err.message || '出错了')
        })
        .finally(() => {
          this.loading = false
        })
    },
    /**
     * @description: 设置图表的option
     * @param {Object} data 接口返回的数据
     */
    getOption(data) {
      const xAxisData = Object.keys(data)
      const passCounts = []
      const missCounts = []
      xAxisData.forEach((key) => {
        const item = data[key]
        passCounts.push(item.passCount)
        missCounts.push(item.missCount)
      })
      return {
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
            data: xAxisData,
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
                const firstTemp = value.substring(0, 4) + '\n'
                const sencondTemp =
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
            data: passCounts,
            symbol: 'circle',
            symbolSize: 5,
            itemStyle: { color: '#409eff' },
          },
          {
            name: '不合格',
            type: 'line',
            data: missCounts,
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

<style lang="scss" scoped></style>
