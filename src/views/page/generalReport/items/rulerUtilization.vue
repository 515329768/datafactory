<template>
  <div class="rulerUtilization">
    <div class="modelTitle">规则使用率</div>
    <!--图表-->
    <df-common-chart
      id="ruler_main"
      @handleClick="handleClick"
      :height="`220`"
      :option="optionData"
      v-loading="isLoading"
      element-loading-spinner="false"
      :element-loading-text="tipText"
    ></df-common-chart>
  </div>
</template>

<script>
import { regularUseRatio } from '@/api/reporter'
import commonChart from '@/components/df-common-chart/index.vue'
export default {
  name: 'rulerUtilization',
  components: { commonChart },
  props: {
    dates: {
      type: String,
    },
  },
  data() {
    return {
      isLoading: true,
      chartLineGraph: null,
      seriesData: [],
      optionData: {},
      tipText: '正在加载',
    }
  },
  mounted() {
    this.getrulerUtilizationData()
  },
  methods: {
    handleClick(param) {
      let filterLinkedStr = param.name == '未使用数' ? '0' : '1'
      this.$router.push({
        name: 'detectionRule',
        query: {
          filterLinked: filterLinkedStr,
        },
      })
    },
    /**
     * 调用后台方法获取数据
     */
    getrulerUtilizationData() {
      let _this = this
      let params = {}
      regularUseRatio(params)
        .then((response) => {
          let seriesData = { ...response.data }
          //获取图表配置项
          _this.getOption(seriesData)
          resolve(response)

          _this.isLoading = false
        })
        .catch(() => {
          _this.isLoading = false
        })
    },
    /**
     * 获取图表配置项
     */
    getOption(seData) {
      this.optionData = {
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} ({d}%)',
        },
        legend: {
          orient: 'vertical',
          bottom: '0%',
          right: '0%',
          itemWidth: 10,
          itemHeight: 10,
          icon: 'rect',
          data: ['未使用数', '使用数'],
        },
        calculable: true,
        series: [
          {
            name: '规则使用率',
            type: 'pie',
            radius: '67%',
            center: ['45%', '57%'],
            itemStyle: {
              normal: {
                label: {
                  show: true,
                  formatter: '{b}:{d}% \n\n',
                },
                borderColor: '#fff',
                borderWidth: 3,
              },
            },
            labelLine: {
              normal: {
                lineStyle: {
                  width: 2,
                },
              },
            },
            data: [
              {
                value: seData.usedCount,
                name: '使用数',
                itemStyle: { color: '#b29df7' },
                labelLine: {
                  normal: {
                    length2: 90,
                    width: 2,
                  },
                },
                label: {
                  padding: [0, -90],
                },
              },
              {
                value: seData.neverUsedCount,
                name: '未使用数',
                itemStyle: {
                  color: '#40BEFF',
                },
                labelLine: {
                  normal: {
                    length2: 105,
                  },
                },
                label: {
                  padding: [0, -105],
                },
              },
            ],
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
