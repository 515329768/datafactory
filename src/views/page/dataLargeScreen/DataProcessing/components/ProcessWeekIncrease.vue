<template>
  <div class="detail-box">
    <div class="line-chart" id="processLineChart"></div>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import { getDataChangingTrend } from '@/api/dataBigscreen'
export default {
  name: 'ProcessWeekIncrease',
  props: {
    intervalTime: {
      type: null
    }
  },
  data() {
    return {
      option: null,
      number: 0, // 播放所在下标
      timer: null,
      myInterval: null,
      myIntervalTime: null,
      xData: ['05/01', '05/02', '05/03', '05/04', '05/05', '05/06', '05/07'],
      processData: [0, 863, 46, 777, 9585, 0, 544],
    }
  },
  methods: {
    getDataChangingTrend() {
      getDataChangingTrend()
        .then((response) => {
          var result = response.data
          let xDataArray = []
          let xDataArrayResult = []
          let accessDataArray = []
          result.forEach((element, index) => {
            xDataArray.push(element.dataTime)
            accessDataArray.push(element.dataCount)
          })
          this.processData = accessDataArray
          xDataArray.forEach((element) => {
            var xArray = element.split('-')
            var xString = xArray[1] + '/' + xArray[2]
            xDataArrayResult.push(xString)
            this.xData = xDataArrayResult
          })
          this.$nextTick(() => {
            this.getEchart()
          })
        })
        .catch((error) => {})
    },
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getDataChangingTrend()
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
      let myChart = this.$echarts.init(
        document.getElementById('processLineChart')
      )
      this.option = {
        tooltip: {
          trigger: 'axis',
          showContent: true,
          axisPointer: {
            type: 'line',
            lineStyle: {
              color: '#1fd0d7',
            },
          },
          backgroundColor: 'rgba(0,0,0,0)',
          borderColor: '#000',
          borderWidth: 0,
          borderRadius: 0,
          textStyle: {
            fontSize: this.fontSize(0.16),
            color: '#c7cedf',
          },
          formatter: function (params) {
            let html = ''
            params.forEach((item, index) => {
              html +=
                `<span style=color:` +
                item.color +
                `>` +
                `【` +
                item.value +
                `亿` +
                `】` +
                `</span>`
            })
            return html
          },
        },
        grid: {
          top: '8%',
          left: 0,
          right: '7%',
          bottom: 0,
          containLabel: true, //轴上的数值
        },
        xAxis: {
          type: 'category',
          data: this.xData,
          boundaryGap: false,
          axisTick: {
            show: false,
          },
          axisLabel: {
            interval: 0,
            fontSize: this.fontSize(0.15),
          },
          axisLine: {
            show: false,
            lineStyle: {
              color: '#c7cedf',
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
          axisTick: {
            show: false,
          },
          axisLabel: {
            fontSize: this.fontSize(0.15),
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
            name: '数据处理总量变化趋势',
            type: 'line',
            data: this.processData,
            symbol: 'circle',
            symbolSize: 4,
            showAllSymbol: true,
            animation: false,
            itemStyle: {
              color: '#1fd0d7',
              borderColor: 'rgba(31,208,215,0.3)',
              borderWidth: 4,
              opacity: 1,
            },
            emphasis: {
              itemStyle: {
                color: '#1fd0d7',
                borderColor: 'rgba(31,208,215,0.3)',
                borderWidth: 4,
                opacity: 1,
              },
            },
            lineStyle: {
              color: '#1fd0d7',
              width: 1,
            },
          },
        ],
      }
      myChart.setOption(this.option, true)
      window.addEventListener('resize', () => {
        myChart.resize()
      })
      clearInterval(this.timer)
      this.timer = setInterval(() => {
        myChart.dispatchAction({
          type: 'showTip',
          seriesIndex: 0,
          dataIndex: this.number,
        })
        this.number++
        if (this.number > this.processData.length) {
          this.number = 0
        }
      }, 1000)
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
      this.getDataChangingTrend()
    } else {
      this.$nextTick(() => {
        this.getEchart()
      })
    }
  },
  beforeDestroy() {
    clearInterval(this.timer)
    clearInterval(this.myInterval)
  },
  watch: {
    intervalTime(newVal, oldVal) {
      if (newVal !== '') {
        this.myIntervalTime = newVal * 1000
        if (window.largeSreenSwitch) {
          this.myIntervalFun()
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.detail-box {
  height: 2.8rem;
  .line-chart {
    width: 100%;
    height: 100%;
  }
}
</style>
