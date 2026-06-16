<template>
  <df-common-chart height="250" :option="option" v-loading="loading" />
</template>

<script>
import CommonChart from '@/components/df-common-chart/index.vue'
import { focusOnNum } from '@/api/dataQuality/qualityManage'
export default {
  name: 'FocusOnNum',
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
    //   focusOnReportCount: 11,
    //   normalReportCount: 20,
    // });
    this.getData()
  },
  methods: {
    /**
     * @description: 获取数据，设置图表数据
     */
    getData() {
      this.loading = true
      focusOnNum()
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
     * @param {Object} data 接口返回的数据 focusOnReportCount关注的数量  normalReportCount没有关注的数量
     */
    getOption(data) {
      const { focusOnReportCount, normalReportCount } = data
      return {
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} ({d}%)',
        },
        legend: {
          orient: 'vertical',
          right: '10%',
          bottom: '0%',
          icon: 'circle',
          data: ['非关注任务', '重点关注任务'],
        },
        calculable: true,
        // graphic: {
        //   type: "text",
        //   left: "35%",
        //   top: "52%",
        //   style: {
        //     text: "待确认",
        //     fill: "#dee1e8",
        //     fontSize: 20,
        //     fontWeight: "bold",
        //   },
        // },
        series: [
          {
            name: '待确认报告统计',
            type: 'pie',
            radius: ['40%', '67%'],
            center: ['40%', '57%'],
            itemStyle: {
              normal: {
                label: {
                  show: false,
                },
                labelLine: {
                  show: false,
                },
              },
            },
            data: [
              {
                value: normalReportCount,
                name: '非关注任务',
                itemStyle: { color: '#ADD876' },
              },
              {
                value: focusOnReportCount,
                name: '重点关注任务',
                itemStyle: { color: '#FF8C00' },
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
