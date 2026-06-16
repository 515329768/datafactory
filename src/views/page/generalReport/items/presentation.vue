<template>
  <div class="presentation">
    <div class="modelTitle">关注报告统计</div>
    <!--图表-->
    <df-common-chart
      @handleClick="handleClick"
      id="presentation_main"
      :option="optionData"
      :height="`220`"
      v-loading="isLoading"
      element-loading-spinner="false"
    ></df-common-chart>
  </div>
</template>

<script>
import { unConfirmed } from '@/api/reporter'
import commonChart from '@/components/df-common-chart/index.vue'
export default {
  name: 'presentation',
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
    handleClick(params) {
      let taskReportType = params.name == '非关注报告' ? 'unFocus' : 'focusOn'
      this.$router.push({
        name: 'reportManage',
        query: {
          taskReportType: taskReportType,
        },
      })
    },
    /**
     * 调用后台方法获取数据
     */
    getPresentationData() {
      let _this = this
      let params = {}
      return new Promise((resolve, reject) => {
        unConfirmed(params)
          .then((response) => {
            let seriesData = { ...response.data }
            _this.getOption(seriesData)
            resolve(response)

            _this.isLoading = false
          })
          .catch((error) => {
            reject(error)
          })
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
          right: '10%',
          bottom: '0%',
          icon: 'circle',
          data: ['非关注报告', '重点关注报告'],
        },
        calculable: true,
        graphic: {
          type: 'text',
          left: '35%',
          top: '52%',
          style: {
            text: '待确认',
            fill: '#dee1e8',
            fontSize: 20,
            fontWeight: 'bold',
          },
        },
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
                value: seData.normalReportCount,
                name: '非关注报告',
                itemStyle: { color: '#ADD876' },
              },
              {
                value: seData.focusOnReportCount,
                name: '重点关注报告',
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

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';
</style>

<style>
.presentation .el-loading-text {
  word-break: break-all;
}
</style>
