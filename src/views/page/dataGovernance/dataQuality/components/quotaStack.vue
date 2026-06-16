<template>
  <div class="quotaStack">
    <df-common-chart
      v-if="Object.keys(optionData).length > 0"
      id="quota-stack"
      @handleClick="handleClick"
      :height="`350`"
      :option="optionData"
      v-loading="isLoading"
      element-loading-spinner="false"
      :element-loading-text="tipText"
    ></df-common-chart>
  </div>
</template>

<script>
import { getRegexHistoryPassRatio } from '@/api/dataQuality/qualityManage'
import commonChart from '@/components/df-common-chart/index.vue'
export default {
  name: 'quotaStack',
  components: { commonChart },
  props: {
    reportId: {
      type: String,
    },
  },
  data() {
    return {
      isLoading: true,
      optionData: {},
      tipText: '正在加载',
    }
  },
  watch: {
    reportId(val) {
      if (!!val) {
        this.getRegexHistoryPassRatio(val)
      } else {
        this.optionData = {}
      }
    },
  },
  mounted() {},
  methods: {
    handleClick(param) {},
    /**
     * 调用后台方法获取数据
     */
    getRegexHistoryPassRatio(val) {
      let params = {
        reportId: val,
      }
      return new Promise((resolve, reject) => {
        getRegexHistoryPassRatio(params)
          .then((response) => {
            let obj = response.data || {}
            let xAxisData = Object.keys(obj)
            let attr = [],
              format = [],
              range = [],
              logical = [],
              primaryKeyUnique = [],
              dataUnique = [],
              dataUpdateRealTime = [],
              score = []
            for (let key in obj) {
              attr.push(obj[key].attr)
              format.push(obj[key].format)
              range.push(obj[key].range)
              logical.push(obj[key].logical)
              primaryKeyUnique.push(obj[key].primaryKeyUnique)
              dataUnique.push(obj[key].dataUnique)
              dataUpdateRealTime.push(obj[key].dataUpdateRealTime)
              score.push(obj[key].score)
            }
            let option = {
              xAxisData,
              attr,
              format,
              range,
              logical,
              primaryKeyUnique,
              dataUnique,
              dataUpdateRealTime,
              score,
            }
            this.getOption(option)

            this.isLoading = false
            resolve(response)
          })
          .catch((error) => {
            this.isLoading = false
            reject(error)
          })
      })
    },
    /**
     * 获取图表配置项
     */
    getOption(params) {
      const textColor = '#333'

      this.optionData = {
        tooltip: {
          trigger: 'axis',
        },
        legend: {
          right: '5%',
        },
        grid: {
          left: '5%',
          right: '5%',
          bottom: '10%',
          top: '15%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: params.xAxisData,
          axisLabel: {
            textStyle: {
              color: '#666',
            },
            interval: 0,
          },
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          axisPointer: {
            type: 'shadow',
          },
        },
        yAxis: {
          type: 'value',
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          axisLabel: {
            formatter: '{value}',
            color: '#666',
          },
        },
        series: [
          {
            name: '属性完整性指标',
            type: 'bar',
            stack: 'total',
            data: params.attr,
            barWidth: '30%',
            label: {
              show: true,
              color: textColor,
            },
            itemStyle: {
              normal: {
                color: '#0059de',
              },
            },
          },
          {
            name: '格式有效性指标',
            type: 'bar',
            stack: 'total',
            data: params.format,
            barWidth: '30%',
            label: {
              show: true,
              color: textColor,
            },
            itemStyle: {
              normal: {
                color: '#3578fb',
              },
            },
          },
          {
            name: '值域有效性指标',
            type: 'bar',
            stack: 'total',
            data: params.range,
            barWidth: '30%',
            label: {
              show: true,
              color: textColor,
            },
            itemStyle: {
              normal: {
                color: '#3597fb',
              },
            },
          },
          {
            name: '逻辑合理性指标',
            type: 'bar',
            stack: 'total',
            data: params.logical,
            barWidth: '30%',
            label: {
              show: true,
              color: textColor,
            },
            itemStyle: {
              normal: {
                color: '#00c2de',
              },
            },
          },
          {
            name: '字段唯一性指标',
            type: 'bar',
            stack: 'total',
            data: params.primaryKeyUnique,
            barWidth: '30%',
            label: {
              show: true,
              color: textColor,
            },
            itemStyle: {
              normal: {
                color: '#00dec6',
              },
            },
          },
          {
            name: '数据唯一性指标',
            type: 'bar',
            stack: 'total',
            data: params.dataUnique,
            barWidth: '30%',
            label: {
              show: true,
              color: textColor,
            },
            itemStyle: {
              normal: {
                color: '#8693f3',
              },
            },
          },
          {
            name: '数据更新及时性指标',
            type: 'bar',
            stack: 'total',
            data: params.dataUpdateRealTime,
            barWidth: '30%',
            label: {
              show: true,
              color: textColor,
            },
            itemStyle: {
              normal: {
                color: '#7653a3',
              },
            },
          },
          // {
          //   name: "合格评分",
          //   type: "line",
          //   data: params.score,
          //   label: {
          //     show: true,
          //     color: "#ff3a3a",
          //   },
          //   itemStyle: {
          //     normal: {
          //       color: "#ff3a3a",
          //     },
          //   },
          // },
        ],
      }
    },
  },
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';
</style>
