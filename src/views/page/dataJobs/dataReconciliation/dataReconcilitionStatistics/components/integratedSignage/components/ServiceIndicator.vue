<template>
  <el-card>
    <df-sub-title class="sub-title mb-14" title="对账单状态分布"></df-sub-title>
    <div ref="pieCharts">
      <df-common-chart id="pie" height="350" :option="option"></df-common-chart>
    </div>
  </el-card>
</template>

<script>
import { DfSubTitle } from '@/components/df-sub-title'
import { getBillStatusStatistics } from '@/api/dataJob/dataReconciliation'
import commonChart from '@/components/df-common-chart/index.vue'
import echarts from 'echarts'

export default {
  name: 'ConfimSetting',
  props: {
    dataProps: {
      type: Object,
      default: () => ({}),
    },
  },
  components: {
    DfSubTitle,
    commonChart,
  },
  computed: {
    option() {
      return {
        legend: {
          top: 'top-right',
          icon: 'circle',
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true,
        },
        series: [
          {
            name: '对账单状态分布',
            type: 'pie',
            radius: '70%',
            center: ['50%', '50%'],
            roseType: 'area',
            // itemStyle: {
            //   borderRadius: 8,
            // },
            itemStyle: {
              borderRadius: 8,
              // borderColor: "#fff",
              borderWidth: 1,
            },
            label: {
              alignTo: 'edge',
              formatter: '{name|{b}}:{c}%',
              minMargin: 5,
              edgeDistance: 10,
              lineHeight: 15,
              rich: {
                time: {
                  fontSize: 10,
                  color: '#999',
                },
              },
            },
            labelLine: {
              length: 20,
              length2: 20,
              maxSurfaceAngle: 80,
            },
            labelLayout: function (params) {
              const isLeft =
                params.labelRect.x < this.$refs.pieCharts.offsetWidth / 2
              const points = params.labelLinePoints
              // Update the end point.
              points[2][0] = isLeft
                ? params.labelRect.x
                : params.labelRect.x + params.labelRect.width
              return {
                labelLinePoints: points,
              }
            },
            color: [
              new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#eee' },
                { offset: 1, color: '#ddd' },
              ]),
              new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#ecd3b9' },
                { offset: 1, color: '#e3c7ab' },
              ]),
              new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#7da7fc' },
                { offset: 1, color: '#4483fb' },
              ]),
              new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#ff9898' },
                { offset: 1, color: '#ff8383' },
              ]),
            ],
            data: this.dataArr,
          },
        ],
      }
    },
  },
  watch: {
    dataProps: {
      handler() {
        this.getBillStatusStatisticsFn()
      },
      deep: true,
      immediate: true,
    },
  },

  data() {
    return {
      pieObj: {
        cancel: 0,
        fail: 0,
        notAccount: 0,
        success: 0,
      },
      dataArr: [],
    }
  },
  methods: {
    getBillStatusStatisticsFn() {
      getBillStatusStatistics({ ...this.dataProps }).then((res) => {
        const { accCancelNum, accFailNum, accSuccessNum, notAccNum } = (res &&
          res.data) || {
          accCancelNum: 0,
          accFailNum: 0,
          accSuccessNum: 0,
          notAccNum: 0,
        }

        const total = accCancelNum + accFailNum + accSuccessNum + notAccNum

        const accCancelRatio =
          total === 0 ? 0 : ((accCancelNum / total) * 100).toFixed(0)
        const accFailRatio =
          total === 0 ? 0 : ((accFailNum / total) * 100).toFixed(0)
        const accSuccessRatio =
          total === 0 ? 0 : ((accSuccessNum / total) * 100).toFixed(0)

        const notAccRatio =
          total === 0
            ? 0
            : 100 - accSuccessRatio - accFailRatio - accCancelRatio

        this.dataArr = [
          { value: accCancelRatio, name: '已销账' },
          { value: notAccRatio, name: '未对账' },
          { value: accSuccessRatio, name: '成功' },
          { value: accFailRatio, name: '失败' },
        ]
      })
    },
  },
}
</script>

<style lang="scss" scoped></style>
