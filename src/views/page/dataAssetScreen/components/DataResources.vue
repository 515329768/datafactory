<template>
  <div class="data-resources">
    <SubTitle title="数据资源" pyTitle="SHUJUZIYUAN" />
    <df-common-chart
      class="resources-chart"
      height="210"
      :option="option"
      unit="px"
    />
  </div>
</template>

<script>
import SubTitle from './SubTitle'
import CommonChart from '@/components/df-common-chart/index.vue'
export default {
  name: 'DataResources',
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
  data() {
    return {
      option: {},
    }
  },
  mounted() {
    //this.option = this.getOption();
  },
  methods: {
    /**
     * @description: 设置图表的option
     * @param {Object} list 接口返回的数据 focusOnReportCount关注的数量  normalReportCount没有关注的数量
     */
    getOption(list = []) {
      const pieData = []
      let total = 0
      list.forEach((item) => {
        let dataCount = 0
        if (item.dataCount) dataCount = Number(item.dataCount)
        total += dataCount
        pieData.push({
          name: item.dataName,
          value: dataCount,
        })
      })
      return {
        title: {
          text: total,
          left: 'center',
          top: 'center',
          textStyle: {
            color: '#fff',
            fontSize: '16px',
            fontWeight: 'normal',
          },
        },
        legend: {
          show: false,
          orient: 'vertical',
          icon: 'circle',
          itemWidht: 10,
          itemHeight: 16,
          itemGap: 20,
          right: '6%',
        },
        color: [
          '#ff6161',
          '#26e3ff',
          '#ffc13a',
          '#10eb98',
          '#fff',
          '#9a9cff',
          '#37a3ff',
        ],
        calculable: true,
        series: [
          {
            type: 'pie',
            name: '数据',
            center: ['50%', '50%'],
            radius: ['60%', '70%'],
            avoidLabelOverlap: true,
            showEmptyCircle: true,
            label: {
              show: true,
              formatter: '{b} {d}%',
              color: '#b3c9d5',
            },
            data: pieData,
          },
          {
            type: 'pie',
            name: '背景1',
            tooltip: {
              show: false,
            },
            center: ['50%', '50%'],
            radius: ['46%', '49%'],
            labelLine: {
              normal: {
                show: false,
              },
            },
            backgroundColor: '#073b51',
            cursor: 'default',
            hoverAnimation: false,
            legendHoverLink: false,
            slient: true,
            data: [
              {
                value: 0,
                name: '',
                itemStyle: {
                  normal: {
                    borderWidth: 4,
                    color: '#093d51',
                  },
                },
              },
            ],
          },
          {
            type: 'pie',
            name: '背景',
            tooltip: {
              show: false,
            },
            center: ['50%', '50%'],
            radius: '42%',
            label: {
              show: false,
            },
            labelLine: {
              normal: {
                show: false,
              },
            },
            backgroundColor: '#073b51',
            cursor: 'default',
            hoverAnimation: false,
            legendHoverLink: false,
            slient: true,
            data: [
              {
                value: 0,
                name: '',
                itemStyle: {
                  normal: {
                    color: '#021f33',
                  },
                },
                hoverAnimation: false,
              },
            ],
          },
        ],
      }
    },
    getOption2(data) {
      const { usedCount, neverUsedCount } = data
      return {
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
                value: usedCount,
                name: '使用数',
                radius: ['40%', '67%'],
                center: ['40%', '57%'],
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
                value: neverUsedCount,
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

<style lang="scss" scoped>
.data-resources {
  position: relative;
  z-index: 2;
  .resources-chart {
    margin-top: 0.625rem;
  }
}
</style>
