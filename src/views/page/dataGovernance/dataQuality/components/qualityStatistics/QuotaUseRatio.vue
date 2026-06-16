<template>
  <df-common-chart height="250" :option="option" v-loading="loading" />
</template>

<script>
import CommonChart from '@/components/df-common-chart/index.vue'
import { quotaUseRatio } from '@/api/dataQuality/qualityManage'
export default {
  name: 'QuotaUseRatio',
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
    //     "usedCount":11,
    //     "neverUsedCount": 20
    // });
    this.getData()
  },
  methods: {
    /**
     * @description: 获取数据，设置图表数据
     */
    getData() {
      this.loading = true
      quotaUseRatio()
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
     * @param {Object} data 接口返回的数据 "usedCount":11,//使用数量 "neverUsedCount":20//未使用数量
     */
    getOption(data) {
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

<style lang="scss" scoped></style>
