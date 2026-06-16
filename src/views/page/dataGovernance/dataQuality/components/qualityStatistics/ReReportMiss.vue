<template>
  <df-common-chart height="250" :option="option" v-loading="loading" />
</template>

<script>
import CommonChart from '@/components/df-common-chart/index.vue'
import { taskStatus } from '@/api/dataQuality/qualityManage'
export default {
  name: 'ReReportMiss',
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
    //   stop: 11, //停止的任务数量
    //   start: 20, //开启的任务数量
    //   success: 20, //执行成功的任务数量
    //   fail: 90, //执行失败的任务数量
    // });
    this.getData()
  },
  methods: {
    /**
     * @description: 获取数据，设置图表数据
     */
    getData() {
      this.loading = true
      taskStatus()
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
      const {
        STOP: stop, //停止的任务数量
        START: start, //开启的任务数量
        SUCCESS: success, //执行成功的任务数量
        FAIL: fail, //执行失败的任务数量
      } = data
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
                value: success,
                name: '执行成功',
                itemStyle: { color: '#98FB98' },
                labelLine: {
                  normal: {
                    length2: 105,
                  },
                },
                label: {
                  padding: [0, -105],
                },
              },
              {
                value: fail,
                name: '执行失败',
                itemStyle: { color: '#DB7093' },
                labelLine: {
                  normal: {
                    length2: 105,
                  },
                },
                label: {
                  padding: [0, -105],
                },
              },
              {
                value: stop,
                name: '未启动',
                itemStyle: { color: '#A9A9A9' },
                labelLine: {
                  normal: {
                    length2: 105,
                  },
                },
                label: {
                  padding: [0, -105],
                },
              },

              {
                value: start,
                name: '启动未执行',
                itemStyle: { color: '#6495ED' },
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
            ],
          },
        ],
      }
    },
  },
}
</script>

<style lang="scss" scoped></style>
