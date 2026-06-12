<template>
  <div class="sharing-box" id="sharingBarCharts"></div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import { geDataSharing } from '@/api/dataBigscreen'
export default {
  name: 'AssetSharing',
  props: {
    intervalTime: {
      type: null
    }
  },
  data() {
    return {
      myInterval: null,
      myIntervalTime: null,
      chartData: [],
    }
  },
  methods: {
    geDataSharing() {
      return new Promise((resolve, reject) => {
        geDataSharing()
          .then((response) => {
            this.chartData = response.data
            this.$nextTick(() => {
              this.getEchart()
            })
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.geDataSharing()
        }, 1)
      }, this.myIntervalTime)
    },
    // 提示信息
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
        customClass: 'my-message-class',
      })
    },
    getEchart() {
      let xData = this.chartData.map((v) => v.TYPENAME)
      let sData = this.chartData.map((v) => v.STATUS1COUNT)
      let nData = this.chartData.map((v) => v.STATUS0COUNT)
      let myChart = this.$echarts.init(
        document.getElementById('sharingBarCharts')
      )
      this.option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'none',
            shadowStyle: {
              color: 'rgba(242, 179, 28,0.3)',
            },
          },
          backgroundColor: '#000000',
          borderColor: '#075a89',
          borderWidth: 1,
          borderRadius: 0,
          textStyle: {
            fontSize: this.fontSize(0.16),
            color: '#c7cedf',
          },
        },
        grid: {
          top: '20%',
          left: '3%',
          right: '5%',
          bottom: '5%',
          containLabel: true, //轴上的数值
        },
        color: ['#1788f1', '#f2b31c'],
        legend: {
          show: true,
          icon: 'rect',
          itemWidth: 12,
          itemHeight: 6,
          top: '2%',
          right: '5%',
          textStyle: {
            fontSize: this.fontSize(0.14),
            color: '#1788f1',
            fontWeight: 700,
          },
        },
        xAxis: {
          type: 'category',
          data: xData,
          boundaryGap: true,
          axisTick: {
            show: false,
          },
          axisLabel: {
            interval: 0,
            fontSize: this.fontSize(0.16),
          },
          axisLine: {
            show: false,
            lineStyle: {
              color: '#1788f1',
            },
          },
        },
        yAxis: {
          type: 'value',
          axisLine: {
            show: false,
            lineStyle: {
              color: '#c7cedf',
            },
          },
          axisLabel: {
            fontSize: this.fontSize(0.16),
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            show: true,
            lineStyle: {
              color: '#075a89',
              opacity: 0.3,
              type: 'dashed',
            },
          },
        },
        series: [
          {
            type: 'bar',
            data: sData,
            name: '已发布',
            barWidth: '20%',
            itemStyle: {
              normal: {
                color: new this.$echarts.graphic.LinearGradient(
                  0,
                  0,
                  0,
                  1,
                  [
                    {
                      offset: 0,
                      color: '#1788f1', // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: 'rgba(0,0,0,0)', // 100% 处的颜色
                    },
                  ],
                  false
                ),
              },
            },
          },
          {
            type: 'bar',
            data: nData,
            barWidth: '20%',
            name: '未发布',
            itemStyle: {
              normal: {
                color: new this.$echarts.graphic.LinearGradient(
                  0,
                  0,
                  0,
                  1,
                  [
                    {
                      offset: 0,
                      color: '#f2b31c', // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: 'rgba(0,0,0,0)', // 100% 处的颜色
                    },
                  ],
                  false
                ),
              },
            },
          },
        ],
      }
      myChart.setOption(this.option, true)

      window.addEventListener('resize', () => {
        myChart.resize()
      })
    },
    fontSize(res) {
      let docEl = document.documentElement,
        clientWidth =
          window.innerWidth ||
          document.documentElement.clientWidth ||
          document.body.clientWidth
      if (!clientWidth) return
      let fontSize = 100 * (clientWidth / 1920)
      return res * fontSize
    },
  },
  created() {},
  mounted() {
    if (window.largeSreenSwitch) {
      this.geDataSharing()
    } else {
      this.$nextTick(() => {
        this.getEchart()
      })
    }
  },
  watch: {
    intervalTime(newVal, oldVal) {
      if (newVal !== '') {
        this.myIntervalTime = newVal * 1000 * 60
        if (window.largeSreenSwitch) {
          this.myIntervalFun()
        }
      }
    },
  },
  beforeDestroy() {
    clearInterval(this.myInterval)
  },
}
</script>

<style lang="scss" scoped>
.sharing-box {
  width: 94%;
  margin: 0 3%;
  height: 2.25rem;
}
</style>
