<template>
  <df-common-chart height="400" :option="option" v-loading="loading" />
</template>

<script>
import CommonChart from '@/components/df-common-chart/index.vue'
import { quotaHot } from '@/api/dataQuality/qualityManage'
export default {
  name: 'QuotaHot',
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
    // this.option = this.getOption([
    //   {
    //     quotaName: "指标名1", //指标名
    //     useCount: 30, //指标使用次数
    //   },
    //   {
    //     quotaName: "指标名2", //指标名
    //     useCount: 40, //指标使用次数
    //   },
    // ]);
    this.getData()
  },
  methods: {
    /**
     * @description: 获取数据，设置图表数据
     */

    getData() {
      this.loading = true
      quotaHot()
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

    getOption(data = []) {
      const quotaNames = []
      const useCounts = []
      data.forEach((item) => {
        quotaNames.push(item.quotaName)
        useCounts.push(item.useCount)
      })
      return {
        tooltip: {
          trigger: 'axis',
        },
        grid: {
          x: '20%',
          y: '7%',
          x2: '5%',
          y2: '10%',
        },
        legend: {
          x: '75%',
          icon: 'rect',
          itemWidth: 18,
          itemHeight: 7,
          data: ['数据项检测热度（次）'],
        },
        calculable: true,
        xAxis: [
          {
            type: 'value',
            name: '(次)',
            nameTextStyle: { color: '#606266' },
            boundaryGap: [0, 0.1],
            splitLine: {
              lineStyle: {
                color: '#dcdfe6',
                width: 1,
                type: 'dashed',
              },
            },
            axisLine: {
              lineStyle: {
                color: '#dcdfe6',
                width: 1,
                type: 'solid',
              },
            },
            axisLabel: { color: '#606266' },
            axisTick: { show: false },
          },
        ],
        yAxis: [
          {
            type: 'category',
            data: quotaNames,
            axisLine: {
              lineStyle: {
                color: '#dcdfe6',
                width: 1,
                type: 'solid',
              },
            },
            axisLabel: { color: '#606266' },
            axisTick: { show: false },
          },
        ],
        series: [
          {
            name: '数据项检测热度（次）',
            type: 'bar',
            data: useCounts,
            itemStyle: {
              normal: {
                color: '#548eef',
                label: {
                  show: true,
                  position: 'right',
                  textStyle: { color: '#606266' },
                },
              },
            },
            barMaxWidth: '15',
          },
        ],
      }
    },
  },
}
</script>

<style lang="scss" scoped></style>
