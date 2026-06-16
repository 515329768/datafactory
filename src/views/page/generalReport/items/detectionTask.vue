<template>
  <div class="detectionTask">
    <div class="modelTitle">检测规则使用热度</div>
    <!--图表-->
    <df-common-chart
      @handleClick="handleClick"
      id="detectionTask_main"
      :height="`340`"
      :option="optionData"
      v-loading="isLoading"
      element-loading-spinner="false"
    ></df-common-chart>
  </div>
</template>

<script>
import { detectionHot } from '@/api/reporter'
import commonChart from '@/components/df-common-chart/index.vue'
export default {
  name: 'detectionTask',
  components: { commonChart },
  data() {
    return {
      isLoading: true,
      chartLineGraph: null,
      optionData: {},
      tipText: '正在加载',
    }
  },
  mounted() {
    this.getDetectionHotData()
  },
  methods: {
    handleClick(param) {
      sessionStorage.setItem('ruleConfigID', param.data.id)
      this.$router.push({
        name: 'reportTaskManage',
      })
    },
    /**
     * 调用后台方法获取数据
     */
    getDetectionHotData() {
      let _this = this
      let params = {}
      _this.isLoading = true
      detectionHot(params)
        .then((response) => {
          let list = response.data
          let category = Object.keys(list)
          let echartValue = Object.values(list)
          _this.getOption(category, echartValue)
          resolve(response)

          _this.isLoading = false
        })
        .catch((error) => {
          _this.isLoading = false

          reject(error)
        })
    },

    getOption(categoryData, value) {
      this.optionData = {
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
          data: ['检测规则使用次数'],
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
            data: categoryData,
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
            name: '检测规则使用次数',
            type: 'bar',
            data: value,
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

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';
.echart-style {
  height: 250px;
}
</style>
