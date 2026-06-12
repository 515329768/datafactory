<template>
  <div class="item-box">
    <h3>今日质检评估报告</h3>
    <div class="bar-chart" id="barChart"></div>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import { getReportScore } from '@/api/dataBigscreen'
export default {
  name: 'QualityReport',
  props: {
    intervalTime: {
      type: null
    }
  },
  data() {
    return {
      yLeftData: ['优秀', '良好', '合格', '较差'],
      yRightData: [100, 293, 33, 12],
      bgData: [],
      myInterval: null,
      myIntervalTime: null,
    }
  },
  methods: {
    getReportScore() {
      getReportScore()
        .then((response) => {
          var resultObj = response.data
          var yLeftArray = Object.keys(resultObj)
          var arrayTemp = []
          yLeftArray.forEach((element) => {
            if (element == 'A') {
              element = '优秀'
              arrayTemp.push(element)
            } else if (element == 'B') {
              element = '良好'
              arrayTemp.push(element)
            } else if (element == 'C') {
              element = '合格'
              arrayTemp.push(element)
            } else if (element == 'D') {
              element = '较差'
              arrayTemp.push(element)
            }
          })
          var yRightData = []
          for (var key in resultObj) {
            if (key == 'A') {
              yRightData.push(resultObj['A'])
            } else if (key == 'B') {
              yRightData.push(resultObj['B'])
            } else if (key == 'C') {
              yRightData.push(resultObj['C'])
            } else if (key == 'D') {
              yRightData.push(resultObj['D'])
            }
          }
          this.yRightData = yRightData
          this.yLeftData = arrayTemp
          this.$nextTick(() => {
            this.getBarEchart()
          })
        })
        .catch((error) => {})
    },
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getReportScore()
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
    getBarEchart() {
      // 实例化对象
      let myChart = this.$echarts.init(document.getElementById('barChart'))

      var max = Math.max(...this.yRightData)
      var bgData = []
      this.yRightData.forEach(() => {
        bgData.push(max)
      })
      this.bgData = bgData
      // 指定配置和数据
      let option = {
        grid: {
          left: '3%',
          right: '2%',
          bottom: '0%',
          top: '0',
          containLabel: true,
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'none',
          },
          textStyle: {
            color: '#1fd0d7',
            fontSize: this.fontSize(0.14),
          },
          formatter: function (params) {
            return (
              "<span style='color:#1788f1'> " +
              params[0].name +
              '：' +
              '</span>' +
              params[0].value
            )
          },
        },
        xAxis: {
          show: false,
          type: 'value',
        },
        yAxis: [
          {
            type: 'category',
            inverse: true,
            axisLabel: {
              show: true,
              textStyle: {
                color: '#1788f1',
              },
              fontSize: this.fontSize(0.16),
            },
            splitLine: {
              show: false,
            },
            axisTick: {
              show: false,
            },
            axisLine: {
              show: false,
            },
            data: this.yLeftData,
          },
          {
            type: 'category',
            inverse: true,
            axisTick: 'none',
            axisLine: 'none',
            show: true,
            axisLabel: {
              textStyle: {
                color: '#c7cedf',
                fontSize: this.fontSize(0.16),
                fontFamily: 'My-Font-DINPro',
              },
            },
            data: this.yRightData,
          },
        ],
        series: [
          {
            name: '今日质检评估报告',
            type: 'bar',
            zlevel: 1,
            itemStyle: {
              normal: {
                barBorderRadius: 70,
                color: '#1788f1',
              },
            },
            barWidth: '14%',
            barCategoryGap: '80%',
            data: this.yRightData,
          },
          {
            name: '背景',
            type: 'bar',
            barWidth: '26%',
            barGap: '-150%',
            data: this.bgData,
            itemStyle: {
              normal: {
                color: '#05132a',
                barBorderRadius: 0,
                barBorderWidth: 1,
                barBorderColor: '#011e3e',
              },
            },
          },
        ],
      }

      // 把配置给实例对象
      myChart.setOption(option, true)
      window.addEventListener('resize', () => {
        myChart.resize()
      })
    },
    fontSize(res) {
      let clientWidth =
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
      this.getReportScore()
    } else {
      this.$nextTick(() => {
        this.getBarEchart()
      })
    }
  },
  beforeDestroy() {
    clearInterval(this.myInterval)
  },
  watch: {
    intervalTime(newVal) {
      if (newVal !== '') {
        this.myIntervalTime = newVal * 1000 * 60
        if (window.largeSreenSwitch) {
          this.myIntervalFun()
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.item-box {
  width: 2.775rem;
  height: 2.583333rem;
  background: url(@/assets/bigscreen_images/report.png) no-repeat center;
  background-size: 100% 100%;
  margin: 0 auto;
  h3 {
    color: #1788f1;
    font-size: 0.21rem;
    text-align: center;
    margin: 0;
    padding: 0.166667rem 0;
    font-weight: normal;
  }
  .bar-chart {
    width: 2.5625rem;
    height: 2.366667rem;
    margin: 0 auto;
  }
}
</style>
