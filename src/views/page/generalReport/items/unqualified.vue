<template>
  <div class="unqualified">
    <div class="modelTitle">检测任务执行情况</div>
    <!--图表-->
    <df-common-chart
      @handleClick="handleClick"
      id="unqualified_main"
      :height="`220`"
      :option="optionData"
      v-loading="isLoading"
      element-loading-spinner="false"
      :element-loading-text="tipText"
    ></df-common-chart>
  </div>
</template>

<script>
import { reReportMiss } from '@/api/reporter'
import { getPreDays } from '@/utils/validate.js'
import commonChart from '@/components/df-common-chart/index.vue'
export default {
  name: 'unqualified',
  components: { commonChart },
  data() {
    return {
      isLoading: true,
      chartLineGraph: null,
      seriesData: [],
      optionData: {},
      tipText: '正在加载',
    }
  },
  props: {
    dates: {
      type: String,
    },
  },
  mounted() {
    this.getPresentationData()
  },
  methods: {
    handleClick(param) {
      let taskStatus = ''

      switch (param.name) {
        case '启动未执行':
          taskStatus = 'start'
          break
        case '执行失败':
          taskStatus = 'fail'
          break
        case '未启动':
          taskStatus = 'stop'
          break
        case '执行成功':
          taskStatus = 'success'
          break
      }

      this.$router.push({
        name: 'reportTaskManage',
        query: {
          taskStatus: taskStatus,
        },
      })
    },
    /**
     * 调用后台方法获取数据
     */
    getPresentationData() {
      let _this = this
      let params = {
        dateStrList: getPreDays(5).join(','),
      }
      reReportMiss(params)
        .then((response) => {
          let seriesData = { ...response.data }
          _this.getOption(seriesData)
          _this.isLoading = false
        })
        .catch((error) => {
          _this.isLoading = false
        })
    },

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
          data: ['启动未执行', '执行失败', '未启动', '执行成功'],
        },
        calculable: true,
        series: [
          {
            name: '检测任务执行情况',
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
                value: seData.success,
                name: '执行成功',
                itemStyle: { color: '#98FB98' },
                labelLine: {
                  normal: {
                    length2: 105,
                    length: 0,
                    show: (function () {
                      if (seData.success == 0) {
                        return false
                      }
                    })(),
                  },
                },
                label: {
                  padding: [0, -105],
                  show: (function () {
                    if (seData.success == 0) {
                      return false
                    }
                  })(),
                },
              },
              {
                value: seData.fail,
                name: '执行失败',
                itemStyle: { color: '#DB7093' },
                labelLine: {
                  normal: {
                    length2: 105,
                    length: 0,
                    show: (function () {
                      if (seData.fail == 0) {
                        return false
                      }
                    })(),
                  },
                },
                label: {
                  padding: [0, -105],
                  show: (function () {
                    if (seData.fail == 0) {
                      return false
                    }
                  })(),
                },
              },
              {
                value: seData.stop,
                name: '未启动',
                itemStyle: { color: '#A9A9A9' },
                labelLine: {
                  normal: {
                    length2: 105,
                    length: 0,
                    show: (function () {
                      if (seData.stop == 0) {
                        return false
                      }
                    })(),
                  },
                },
                label: {
                  padding: [0, -105],
                  show: (function () {
                    if (seData.stop == 0) {
                      return false
                    }
                  })(),
                },
              },

              {
                value: seData.start,
                name: '启动未执行',
                itemStyle: { color: '#6495ED' },
                labelLine: {
                  normal: {
                    length2: 90,
                    length: 0,
                    show: (function () {
                      if (seData.start == 0) {
                        return false
                      }
                    })(),
                  },
                },
                label: {
                  padding: [0, -90],
                  show: (function () {
                    if (seData.start == 0) {
                      return false
                    }
                  })(),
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
</style>

<style>
.unqualified .el-loading-text {
  word-break: break-all;
}
</style>
